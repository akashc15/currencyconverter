import { useEffect , useState } from "react";

function UseCurrencyinfo(currency){

  //  console.log(currency)
    const [data , setdata] = useState({})
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=>res.json())
        .then((res)=>{
           console.log(res[currency][currency])
            setdata(res[currency])})
       
    }, [currency])
    return data;
   
}

export default UseCurrencyinfo

