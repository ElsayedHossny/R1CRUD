import { useState, useMemo } from "react";
import About from "../About/About";

export default function Home() {
  const [Name, setName] = useState("");
  const [Price, setPrice] = useState();
  const [AllProducts, setAllProducts] = useState([]);
  const [TotalPrice, setTotalPrice] = useState(0);
  const [isUpdate, setisUpdate] = useState(false);
  const [editId, setEditId] = useState(null);

  function sayed(x) {
    console.log(x);
  }

  function handelSubmit() {
    if (isUpdate) {
      const updated = AllProducts.map((product) =>
        product.id === editId
          ? { id: editId, Name: Name, Price: Price }
          : product,
      );
      setAllProducts(updated);
      setisUpdate(false);
      setEditId(null);
    } else {
      const newProduct = {
        id: Date.now(),
        Name: Name,
        Price: Price,
      };
      // const arr = [...AllProducts];
      // arr.push(newProduct);
      // setAllProducts(arr);
      setAllProducts([...AllProducts, newProduct]);
    }
    setName("");
    setPrice("");
  }

  function handelUpdate(id) {
    const product = AllProducts.find((product) => product.id === id);
    setName(product.Name);
    setPrice(product.Price);
    setEditId(id);
    setisUpdate(true);
  }

  function handelDelete(id) {
    const filtered = AllProducts.filter((product) => product.id !== id);
    setAllProducts(filtered);
  }

  const derivedTotal = useMemo(() => {
    return AllProducts.reduce((sum, p) => sum + Number(p.Price || 0), 0);
  }, [AllProducts]);

  if (TotalPrice !== derivedTotal) {
    setTotalPrice(derivedTotal);
  }

  return (
    <>
      <div className="container">
        <div className="w-75 mx-auto shadow-lg text-center p-3 mt-5">
          <h2>Create New Product</h2>
          <p
            className="bg-primary px-4 py-3 text-white rounded-3 ms-2 fw-bold"
            style={{ maxWidth: "fit-content" }}
          >
            Total: {TotalPrice}
          </p>

          <input
            onChange={(e) => {
              setName(e.target.value);
            }}
            value={Name}
            type="text"
            className=" form-control  p-2"
            placeholder="Enter Product Name"
          />
          <input
            onChange={(e) => {
              setPrice(e.target.value);
            }}
            value={Price}
            type="number"
            className=" form-control mt-3 p-2"
            placeholder="Enter Product price "
          />
          <button
            onClick={handelSubmit}
            className="bg-primary text-white border-0 rounded-3 w-100 mt-3 p-2 text-center fw-bold"
          >
            {isUpdate ? "Update Product" : "Add Product"}
          </button>
        </div>
        <div className="w-75 mx-auto shadow-lg text-center p-3 mt-5">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {AllProducts.map((product) => (
                <tr className="align-middle" key={product.id}>
                  <td>{String(product.id).slice(-4, -1)}</td>
                  <td>{product.Name}</td>
                  <td>{product.Price}</td>
                  <td>
                    <button
                      onClick={() => {
                        handelUpdate(product.id);
                      }}
                      className="btn btn-warning"
                    >
                      Update
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        handelDelete(product.id);
                      }}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* <About xx={Name} sayed={sayed} /> */}
    </>
  );
}
