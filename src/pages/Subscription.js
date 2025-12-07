import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Subscription.css';

const plans = [
  {
    name: 'Basic',
    price: '$19.99/month',
    features: [
      'Monthly pet health tips newsletter',
      '1 pet walking session per week',
      'Access to booking for standard pet services',
      'Email support',
    ],
  },
  {
    name: 'Premium',
    price: '$49.99/month',
    features: [
      'Weekly pet walking sessions',
      '2 grooming sessions per month',
      'Priority booking for services',
      'Monthly vet consultation (virtual)',
      'Phone & email support',
    ],
  },
  {
    name: 'Elite',
    price: '$89.99/month',
    features: [
      'Unlimited pet walking & daycare services',
      'Weekly grooming sessions',
      'Personalized training sessions monthly',
      'Priority 24/7 customer support',
      'Emergency vet hotline access',
    ],
  },
];

const Subscription = () => {
  const navigate = useNavigate();

  const handleSubscribe = (planName) => {
    navigate('/booknow', { state: { selectedPlan: planName } });
  };

  return (
    <div className="subscription-container">
      <h2>Choose Your Subscription Plan</h2>
      <div className="subscription-plans">
        {plans.map((plan, index) => (
          <div className="plan-card" key={index}>
            <h3>{plan.name}</h3>
            <p className="plan-price">{plan.price}</p>
            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <button 
              className="subscribe-btn"
              onClick={() => handleSubscribe(plan.name)}
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subscription;
