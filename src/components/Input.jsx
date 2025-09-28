function InputBox({
    label,
    Amount , 
    onchangeAmount,
    onchangecurrency,
    currencyoptions = [],
    Amountdisabled = false,
    currencydisable = false,
    selectCurrencies = "usd",
    className = "",
}) {
   

    return (
        <div className={`bg-white p-3 rounded-lg text-black flex `}>
            <div className="w-1/2">
            <label className="text-black/40 mb-2 inline-block">
                {label}
            </label>

            <input className="outline-none w-full bg-transparent py-1.5" type="number"
             placeholder="Amount"
             value={Amount}
             disabled = {Amountdisabled}
             onChange={(e)=> onchangeAmount && onchangeAmount(Number(e.target.value)) }
             />
             </div>
             <div className="w-1/2 flex flex-wrap justify-end text-right">
             <p className="text-black/40 mb-2 w-full">Currency Type</p>
             <select  className="rounded-lg px-1 py-1 bg-gray-600 cursor-pointer outline-none"
            value={selectCurrencies}  
            onChange={(e)=>onchangecurrency && onchangecurrency(e.target.value)}
            >
                {currencyoptions.map((currency)=> (
                    <option key = {currency} value={currency}>
                         {currency}
                    </option>
                ))}
                


             </select>
             </div>
        </div>
    );
}

export default InputBox;