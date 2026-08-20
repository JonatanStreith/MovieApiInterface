const CalculateTaxPrice = (price) => {
    if (price < 0) throw new Error('Price cannot be negative')
        return price * 1.25;
}

export default CalculateTaxPrice