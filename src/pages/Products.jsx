import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Pagination from '../components/Pagination'
import Search from '../components/Search'
import Sorting from '../components/Sorting'

const Products = () => {

    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const itemsPerPage = 10
    const [totalPages, setTotalPages] = useState(1)
    const [currentPage, setCurrentPage] = useState(1)

    const [searchTerm, setSearchTerm] = useState("")

    const [sortCriteria, setSortCriteria] = useState("")

    useEffect(() => {
        setIsLoading(true);
        setError(null);

        let baseUrl = searchTerm
            ? `https://dummyjson.com/products/search?q=${searchTerm}&limit=${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage
            }`
            : `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage
            }`;

        if (sortCriteria) {
            const spiltSortCriteria = sortCriteria.split("-");
            // console.log(spiltSortCriteria);
            baseUrl += `&sortBy=${spiltSortCriteria[0]}&order=${spiltSortCriteria[1]}`;
        }


        fetch(baseUrl)
            .then((res) => res.json())
            .then((data) => {
                setProducts(data.products);
                setTotalPages(Math.ceil(data.total / itemsPerPage));
            })
            .catch((error) => setError(error.message))
            .finally(() => setIsLoading(false));

    }, [currentPage, searchTerm, sortCriteria]);



    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value)
        setCurrentPage(1)
    }
    //Search in the same page---->
    // const filterProducts = products.filter((product) =>
    //   product.title.toLowerCase().includes(searchTerm.toLowerCase())
    // );

    const handleSortChange = (e) => {
        setSortCriteria(e.target.value)
        setCurrentPage(1)
    }



    return (
        <div className="products-container">
            <h2>All products</h2>

            <div className="filters">
                <Search
                    searchTerm={searchTerm}
                    onHandleSearchChange={handleSearchChange}
                />
                <Sorting
                    sortCriteria={sortCriteria}
                    onHandleSortChange={handleSortChange}
                />
            </div>

            {isLoading && <p>Products are loading..</p>}

            {error && <p className="error">{error}</p>}

            {!isLoading && (
                <>
                    <section className="products">
                        {products &&
                            products.length > 0 &&
                            products.map((product) => {
                                return (
                                    <article key={product.id} className="product">
                                        <img
                                            src={product.images[0]}
                                            alt={product.title}
                                            className="product_img"
                                        />
                                        <h3>{product.title}</h3>
                                        <p>{product.category}</p>
                                        <p>Price: {product.price}</p>
                                        <p>{product.description.substring(0, 50)}...</p>
                                        <Link
                                            className='product_link'
                                            to={`/products/${product.id}`}
                                            state={product}
                                        >
                                            Show details</Link>
                                    </article>
                                );
                            })}
                    </section>

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        onPrevious={() =>
                            setCurrentPage((p) => Math.max(1, p - 1))
                        }
                        onNext={() =>
                            setCurrentPage((p) =>
                                Math.min(totalPages, p + 1)
                            )
                        }
                    />
                </>
            )}
        </div>

    )
}

export default Products
