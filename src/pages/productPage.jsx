
import axios from "axios"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import ProductCard from "../components/productCard"
import LoadingAnimation from "../components/loadingAnimation"
import { BiSearch } from "react-icons/bi"


export default function ProductPage(){

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")


    useEffect(
        ()=>{
            if(loading){

                const path = searchQuery.trim() === ""
                    ? "/products"
                    : "/products/search/" + encodeURIComponent(searchQuery.trim())

                axios.get(import.meta.env.VITE_API_URL + path)
                .then(
                    (response)=>{
                        setProducts(response.data)
                        setLoading(false)
                    }
                ).catch(
                    ()=>{
                        toast.error("Error fetching products. please tyr again")
                        setLoading(false)
                    }
                )
            }
        },[loading, searchQuery]
    )


    return(
        <div className="flex justify-center items-center flex-wrap bg-primary relative">

            {/* Search Input Panel */}
            <div className="w-full flex justify-center items-center p-5">
                
                <input
                
                    type="text"
                    placeholder="Search products....."
                    value={searchQuery}
                    onChange={
                        (e)=>{
                            setSearchQuery(e.target.value)
                            setLoading(true)
                        }
                    }
                    className="w-[400px] max-w-[500px] p-3 h-8 rounded-lg border bg-accent/20 backdrop-blur-2xl border-gray-300 outline-none focus:border-blue-500 fixed z-2"
                />
            
            </div>


            {
                loading && <LoadingAnimation/>
            }


            {
                products.map(
                    (item)=>{
                        return(
                            <ProductCard product={item} key={item.productId}/>
                        )
                    }

                )
            }

        </div>
    )
}
