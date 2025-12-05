import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import ApiService from '../services/ApiService';
import {Plan} from '../types/Plan';

const PlansScreen: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState<string | null>(null);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      const response: {success: boolean; data?: Plan[]} = await ApiService.get('/api/plans');
      if (response.success && response.data) {
        setPlans(response.data);
      }
    } catch (error) {
      console.error('Erro ao carregar planos:', error);
      Alert.alert('Erro', 'Não foi possível carregar os planos');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (planId: string) => {
    setPurchasing(planId);
    
    // Simular processo de compra
    setTimeout(() => {
      Alert.alert(
        'Compra Simulada',
        'Em um app real, aqui seria integrado com Stripe, PayPal ou outro gateway de pagamento.',
        [
          {
            text: 'OK',
            onPress: () => setPurchasing(null),
          },
        ]
      );
    }, 2000);
  };

  const getPlanColor = (planId: string) => {
    switch (planId) {
      case 'nebula_lite':
        return '#888';
      case 'nebula':
        return '#4CAF50';
      case 'nebula_ultra':
        return '#FFD700';
      default:
        return '#888';
    }
  };

  const formatPrice = (price: number) => {
    return price === 0 ? 'Grátis' : `R$ ${price}/mês`;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Carregando planos...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Escolha seu Plano</Text>
        <Text style={styles.subtitle}>
          Selecione o plano que melhor atende às suas necessidades
        </Text>
      </View>

      <View style={styles.plansContainer}>
        {plans.map((plan) => (
          <View
            key={plan.id}
            style={[
              styles.planCard,
              plan.popular && styles.popularPlan,
              {borderColor: getPlanColor(plan.id)},
            ]}>
            {plan.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>MAIS POPULAR</Text>
              </View>
            )}

            <Text style={[styles.planName, {color: getPlanColor(plan.id)}]}>
              {plan.displayName}
            </Text>
            
            <Text style={styles.planPrice}>{formatPrice(plan.price)}</Text>
            
            <Text style={styles.planCredits}>
              {plan.credits === -1 ? 'Créditos Ilimitados' : `${plan.credits} créditos/mês`}
            </Text>

            <View style={styles.featuresContainer}>
              {plan.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={styles.featureIcon}>✓</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={[
                styles.purchaseButton,
                {backgroundColor: getPlanColor(plan.id)},
                purchasing === plan.id && styles.purchaseButtonDisabled,
              ]}
              onPress={() => handlePurchase(plan.id)}
              disabled={purchasing === plan.id}>
              {purchasing === plan.id ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.purchaseButtonText}>
                  {plan.price === 0 ? 'Plano Atual' : 'Assinar Agora'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💳 Pagamento seguro via Stripe{'\n'}
          🔄 Cancele a qualquer momento{'\n'}
          📞 Suporte 24/7 disponível
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  loadingText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 16,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    lineHeight: 22,
  },
  plansContainer: {
    paddingHorizontal: 20,
  },
  planCard: {
    backgroundColor: '#16213e',
    borderRadius: 15,
    padding: 25,
    marginBottom: 20,
    borderWidth: 2,
    position: 'relative',
  },
  popularPlan: {
    borderWidth: 3,
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    left: 20,
    backgroundColor: '#FFD700',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
  popularText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  planPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
  },
  planCredits: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 25,
  },
  featuresContainer: {
    marginBottom: 25,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureIcon: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
  featureText: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
  },
  purchaseButton: {
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  purchaseButtonDisabled: {
    opacity: 0.6,
  },
  purchaseButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default PlansScreen;