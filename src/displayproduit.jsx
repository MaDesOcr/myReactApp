import { useState } from "react";
import { useEffect } from "react";
import ProductCard from "./ProductCard";
import "./displayproduit.css"

function DisplayProduit() {

    const [dataProduit, setDataProduit] = useState([])

    useEffect(()=>{
        fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then(data => setDataProduit(data.products))
    })

  return (
    <>
        <div className= "products-card-list">
            {dataProduit.map((produit, i)=>(
                <div key={i}>
                    <ProductCard product = {produit}>
                    </ProductCard>
                </div>
                )
            )}
        </div>

    </> 
    
    
  )
}

export default DisplayProduit