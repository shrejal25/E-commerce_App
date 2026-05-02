import React, { useState } from 'react';
import './AddProduct.css';
import upload_area from '../../assets/upload_area.svg';

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [productDetails, setProductDetails] = useState({
    name: '',
    image: '',
    category: 'women',
    new_price: '',
    old_price: '',
  });
  const [errors, setErrors] = useState({}); // To track validation errors

  const imageHandler = (e) => {
    setImage(e.target.files[0]);
  };

  const changeHandler = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let isValid = true;
    let errors = {};

    // Validate product name
    if (!productDetails.name) {
      isValid = false;
      errors.name = 'Product name is required';
    }

    // Validate prices
    if (!productDetails.new_price || isNaN(productDetails.new_price)) {
      isValid = false;
      errors.new_price = 'Valid new price is required';
    }

    if (!productDetails.old_price || isNaN(productDetails.old_price)) {
      isValid = false;
      errors.old_price = 'Valid old price is required';
    }

    // Validate image
    if (!image) {
      isValid = false;
      errors.image = 'Image is required';
    }

    setErrors(errors);
    return isValid;
  };

  const Add_Product = async () => {
    if (!validate()) {
      return; // Prevent submission if validation fails
    }

    console.log(productDetails);
    let responseData;
    let product = productDetails;
    let formData = new FormData();
    formData.append('product', image);

    console.log(formData);
    await fetch('http://localhost:4000/upload', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    })
      .then((resp) => resp.json())
      .then((data) => {
        responseData = data;
      });

    if (responseData.success) {
      console.log("Product", product);
      product.image = responseData.image_url;
      console.log("pname", product.name);

      await fetch('http://localhost:4000/addproduct', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: product.name,
          image: product.image,
          new_price: product.new_price,
          old_price: product.old_price,
          category: product.category,
        }),
      })
        .then((resp) => resp.json())
        .then((data) => {
          data.success ? alert("Product Added") : alert("Failed");
        });
    }
  };

  return (
    <div className='add_product'>
      <div className="addproduct_itemfield">
        <p>Product Title</p>
        <input
          value={productDetails.name}
          onChange={changeHandler}
          type="text"
          name="name"
          placeholder='type here'
        />
        {errors.name && <p className="error text-danger" style={{color:"red"}}>{errors.name}</p>}
      </div>
      <div className="addproduct_price">
        <div className="addproduct_itemfield">
          <p>Price</p>
          <input
            value={productDetails.old_price}
            onChange={changeHandler}
            type="text"
            name='old_price'
            placeholder='type here'
          />
          {errors.old_price && <p className="error text-center" style={{color:"red"}}>{errors.old_price}</p>}
        </div>
        <div className="addproduct_itemfield">
          <p>Offer Price</p>
          <input
            value={productDetails.new_price}
            onChange={changeHandler}
            type="text"
            name='new_price'
            placeholder='type here'
          />
          {errors.new_price && <p className="error text-center" style={{color:"red"}}>{errors.new_price}</p>}
        </div>
      </div>
      <div className="addproduct_itemfield">
        <p>Product Category</p>
        <select
          value={productDetails.category}
          onChange={changeHandler}
          name="category"
          className='add_product_selector'
        >
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kid">Kid</option>
        </select>
      </div>
      <div className="addproduct_itemfield">
        <label htmlFor="file_input">
          <img
            src={image ? URL.createObjectURL(image) : upload_area}
            className='addproduct_thumnail_img'
            alt=""
          />
        </label>
        <input
          onChange={imageHandler}
          type="file"
          name='image'
          id='file_input'
          hidden
        />
        {errors.image && <p className="error text-center" style={{color:"red"}}>{errors.image}</p>}
      </div>
      <button onClick={() => { Add_Product() }} className='addproduct_btn'>Add</button>
    </div>
  );
};

export default AddProduct;
