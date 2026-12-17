// Future payment integration boundary: disabled. No provider or transaction processing is configured.
export const paymentIntegration=Object.freeze({status:'NOT_CONFIGURED',async beginCheckout(){throw new Error('Payments are disabled in this prototype.')}});
