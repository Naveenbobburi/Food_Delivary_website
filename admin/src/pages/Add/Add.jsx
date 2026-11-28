import React, { useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
const Add = () => {

  const [image, setImage] = React.useState(false);
  const [data,setData] = React.useState({
    name:"",
    description:"",
    category:"Salad",
    price:""
  })

  const OnchangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }

  const onSubmitHandler = async(event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("image", image);
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("price", data.price);
  }
  return (
    <div className='add'>
      <form className='flex-col' onSubmit={onSubmitHandler}>
        <div className="add-img-upload">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="Upload" />
          </label>
          <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden required/>
        </div>
        <div className="add-product-name">
          <p>Product Name</p>
          <input onChange={OnchangeHandler} value={data.name} type="text" name="name" placeholder='Type-here'/>
        </div>
        <div className="add-product-description flex-col" >
          <p>Product Description</p>
          <textarea onChange={OnchangeHandler} value={data.description} name="description" placeholder='Write Cont' required rows="6"/>
        </div>
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Product Category</p>
            <select onChange={OnchangeHandler} value={data.category} name="category">
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Desserts">Desserts</option>
              <option value="Sandwiches">Sandwiches</option>
              <option value="Cake">Cake</option>
              <option value="Pure veg">Pure veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>
          <div className="add-price flex-col">
            <p>Product Price</p>
            <input type="text" name="Product Price" placeholder='$20'/>
          </div>
        </div>
        <button type="submit" onClick={OnchangeHandler} value={data.price} className="add-button">Add</button>
      </form>
    </div>
  )
}

export default Add
