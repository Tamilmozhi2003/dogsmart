
import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/image/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/image/dog1.jpg';
import image2 from '../assets/image/food.jpg';
import image3 from '../assets/image/toys.jpg';
import image4 from '../assets/image/belts.jpg';
import image5 from '../assets/image/bouls.jpg';

function Home()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'green' }}

>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        DOGGY MART
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/our products" className="nav-link text-white d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about us" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        </ul>
    </div>
  </div>
</nav>

<section>
    <div className="container mt-3">
  <div className="row align-items-center">
    <h2>HOME</h2>
  
    <div className="col-sm-6 col-lg-5 mt-2 mb-5 ms-auto text-end">
      <img
        src={image1}className="img-fluid"
alt="pet shop"
      />
    </div>
    <div className="col-md-6">
      <h1 className="fw-bold">Welcome to Doggy Mart</h1>
      <p className="text-muted">
      Doggy Mart offers premium food, toys, and accessories for your beloved dogs.
Shop quality products that keep your pets happy, healthy, and active every day. 🐶
      </p>
      <button className="btn btn-primary">
        Order Now
      </button>
    </div>
 </div>
</div>
</section>


<div className="container mt-3">
  <div className="row align-items-center">
    <h2>POPULAR PRODUCTS</h2>
    <p>Discover our best-selling dog food, fun toys, strong leashes, cozy beds, grooming kits, tasty treats, and daily care essentials.</p>
<div className="container mt-5 mb-5">
  <div className="row">
<div className="col-sm-3   mb-5">
  <img src={image2} className="img-fluid rounded circle" alt="pet shop"/>
  <h5 class="card-title">Dog Food</h5>
  <p class="card-text">Healthy & tasty meals</p>
</div>

  <div className="col-sm-3 mb-5">
  <img src={image3} className="img-fluid rounded circle" alt="pet shop"/>
  <h5 class="card-title">Dog toys</h5>
  <p class="card-text">Fun toys for playtime</p>
  </div>
   <div className="col-sm-3 mb-5">
  <img src={image4} className="img-fluid rounded circle" alt="pet shop"/>
  <h5 class="card-title">Dog belt</h5>
  <p class="card-text">Strong & stylish belts</p>
  </div>
 <div className="col-sm-3 mb-5">
  <img src={image5} className="img-fluid rounded circle" alt="pet shop"/>
  <h5 class="card-title">Dog Bouls</h5>
  <p class="card-text">Durable Feeding Bowls</p>
  </div>
</div>
</div>
</div>
</div>

<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p> Our mission is to support every dog owner with trusted pet care solutions and friendly service.
            </p>
        </div>

        <div className="footer-col">
            <h4> Opening hours</h4>
            <ul>
                <li><a href="#">home</a></li>
                <li><a href="#">about</a></li>
                <li><a href="#">contact</a></li>

                
    
            </ul>
        </div>

        <div className="footer-col">
            <h4>social media</h4>
            <p>Email:pet@gmail.com</p>
            <p>Phone: +91 98745 43210</p>
            <p>Instagram</p>
        </div>

    </div>
</footer>
</>

    );
}
export default Home;