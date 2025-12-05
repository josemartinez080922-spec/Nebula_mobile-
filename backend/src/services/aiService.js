const axios = require('axios');

class AIService {
  constructor() {
    this.openaiApiKey = process.env.OPENAI_API_KEY;
    this.anthropicApiKey = process.env.ANTHROPIC_API_KEY;
  }

  async processTask(task) {
    try {
      switch (task.aiModel) {
        case 'gpt-3.5-turbo':
        case 'gpt-4':
          return await this.processWithOpenAI(task);
        case 'claude-3-sonnet':
        case 'claude-3-opus':
          return await this.processWithAnthropic(task);
        default:
          throw new Error('Modelo AI não suportado');
      }
    } catch (error) {
      console.error('Erro no processamento AI:', error);
      throw error;
    }
  }

  async processWithOpenAI(task) {
    if (!this.openaiApiKey) {
      throw new Error('OpenAI API key não configurada');
    }

    const prompt = this.buildPrompt(task);
    
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: task.aiModel,
      messages: [
        {
          role: 'system',
          content: this.getSystemPrompt(task.type)
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: this.getMaxTokens(task.type),
      temperature: 0.7
    }, {
      headers: {
        'Authorization': `Bearer ${this.openaiApiKey}`,
        'Content-Type': 'application/json'
      }
    });

    return {
      result: response.data.choices[0].message.content,
      metadata: {
        model: task.aiModel,
        tokensUsed: response.data.usage.total_tokens,
        finishReason: response.data.choices[0].finish_reason
      }
    };
  }

  async processWithAnthropic(task) {
    if (!this.anthropicApiKey) {
      throw new Error('Anthropic API key não configurada');
    }

    const prompt = this.buildPrompt(task);
    const systemPrompt = this.getSystemPrompt(task.type);
    
    const response = await axios.post('https://api.anthropic.com/v1/messages', {
      model: task.aiModel,
      max_tokens: this.getMaxTokens(task.type),
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    }, {
      headers: {
        'x-api-key': this.anthropicApiKey,
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01'
      }
    });

    return {
      result: response.data.content[0].text,
      metadata: {
        model: task.aiModel,
        tokensUsed: response.data.usage.input_tokens + response.data.usage.output_tokens,
        finishReason: response.data.stop_reason
      }
    };
  }

  buildPrompt(task) {
    let prompt = `Título: ${task.title}\n\nDescrição: ${task.description}\n\n`;
    
    if (task.input.text) {
      prompt += `Texto de entrada:\n${task.input.text}\n\n`;
    }
    
    if (task.input.parameters) {
      prompt += `Parâmetros adicionais:\n${JSON.stringify(task.input.parameters, null, 2)}\n\n`;
    }
    
    return prompt;
  }

  getSystemPrompt(taskType) {
    const prompts = {
      text_generation: `Você é um assistente especializado em geração de texto. Crie conteúdo de alta qualidade, criativo e relevante baseado nas instruções fornecidas. Mantenha um tom profissional e adequado ao contexto.`,
      
      code_generation: `Você é um desenvolvedor experiente especializado em múltiplas linguagens de programação. Gere código limpo, eficiente e bem documentado. Inclua comentários explicativos quando necessário e siga as melhores práticas de desenvolvimento.`,
      
      analysis: `Você é um analista especializado capaz de examinar dados, textos e informações de forma crítica e detalhada. Forneça análises profundas, insights valiosos e conclusões bem fundamentadas.`,
      
      translation: `Você é um tradutor profissional especializado em múltiplos idiomas. Forneça traduções precisas, mantendo o contexto, tom e nuances do texto original. Adapte expressões idiomáticas quando necessário.`,
      
      summarization: `Você é especialista em resumir informações de forma clara e concisa. Extraia os pontos principais e informações mais relevantes, mantendo a essência do conteúdo original.`,
      
      custom: `Você é um assistente AI versátil capaz de realizar diversas tarefas. Analise cuidadosamente a solicitação e forneça a melhor resposta possível baseada nas instruções fornecidas.`
    };
    
    return prompts[taskType] || prompts.custom;
  }

  getMaxTokens(taskType) {
    const limits = {
      text_generation: 2000,
      code_generation: 3000,
      analysis: 2500,
      translation: 1500,
      summarization: 1000,
      custom: 2000
    };
    
    return limits[taskType] || 2000;
  }

  // Método para estimar tempo de processamento
  estimateProcessingTime(task) {
    const baseTimes = {
      text_generation: 30,
      code_generation: 45,
      analysis: 60,
      translation: 20,
      summarization: 15,
      custom: 40
    };
    
    const modelMultipliers = {
      'gpt-3.5-turbo': 1,
      'gpt-4': 2.5,
      'claude-3-sonnet': 1.5,
      'claude-3-opus': 3
    };
    
    const baseTime = baseTimes[task.type] || 30;
    const multiplier = modelMultipliers[task.aiModel] || 1;
    
    return Math.ceil(baseTime * multiplier);
  }
}

module.exports = new AIService();