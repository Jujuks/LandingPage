export default function Home() {
  return (
    <>
      {/* Header Section */}
      <header className="main-header">
        <div className="container">
          <div className="header-top">
            <a href="/" className="logo">Dakingo</a>
            <div className="header-actions">
              <div className="search-wrapper">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Search" />
                <button className="search-btn-icon" aria-label="Support">
                  <i className="fa-solid fa-headset"></i>
                </button>
              </div>
              <div className="user-menu">
                <i className="fa-solid fa-cart-shopping"></i>
                <span>Login/Signup</span>
              </div>
            </div>
          </div>
          <div className="header-bottom">
            <nav>
              <ul className="nav-links">
                <li><a href="#">Cakes</a></li>
                <li><a href="#">Theme Cakes</a></li>
                <li><a href="#">Desserts</a></li>
                <li><a href="#">Birthday</a></li>
                <li><a href="#">Hampers</a></li>
                <li><a href="#">Anniversary</a></li>
                <li><a href="#">Occasions</a></li>
              </ul>
            </nav>
            <button className="btn-order">ORDER NOW</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-curve"></div>
        <div className="container hero-container">
            <div className="hero-left">
                <div className="main-cake-wrapper">
                    <img src="/images/main_cake.png" alt="Decadent Chocolate Cake" className="main-cake" />
                </div>
            </div>
            <div className="hero-center">
                <h1 className="hero-title">
                    DECADENT <br />
                    CHOCOLATE <br />
                    BLISS! <span className="signature-text">Dakingo</span>
                </h1>
                <p className="hero-subtitle">Satisfy Your Sweet Cravings</p>
                <div className="promo-box">
                    <p className="promo-small">Special Offer!</p>
                    <p className="promo-large">SAVE 20%</p>
                </div>
            </div>
            <div className="hero-right">
                <div className="small-cake-wrapper top-cake">
                    <img src="/images/lava_cake.png" alt="Chocolate Lava Cake" className="small-cake" />
                </div>
                <div className="small-cake-wrapper bottom-cake">
                    <img src="/images/chocolate_slice.png" alt="Chocolate Slice" className="small-cake" />
                </div>
            </div>
        </div>
      </section>

      {/* Menu & Bestsellers */}
      <main className="container">
          <section className="menu-section">
              <div className="menu-header">
                  <div>
                      <h2 className="menu-title">Menu</h2>
                      <p className="menu-subtitle">What will you wish for?</p>
                      <div className="diet-icons">
                          <span className="diet-icon red-icon" title="Non-vegetarian"><i className="fa-solid fa-cookie-bite"></i></span>
                          <span className="diet-icon green-icon" title="Vegetarian"><i className="fa-solid fa-leaf"></i></span>
                          <span className="diet-icon yellow-icon" title="Eggless"><i className="fa-solid fa-egg"></i></span>
                      </div>
                  </div>
              </div>
              <div className="category-cards">
                  <div className="cat-card">
                      <div className="cat-icon"><i className="fa-solid fa-cake-candles"></i></div>
                      <p>CLASSIC</p>
                  </div>
                  <div className="cat-card">
                      <div className="cat-icon"><i className="fa-solid fa-crown"></i></div>
                      <p>GOURMET</p>
                  </div>
                  <div className="cat-card">
                      <div className="cat-icon"><i className="fa-solid fa-ice-cream"></i></div>
                      <p>DESSERTS</p>
                  </div>
                  <div className="cat-card">
                      <div className="cat-icon"><i className="fa-solid fa-cookie"></i></div>
                      <p>COOKIES</p>
                  </div>
              </div>
          </section>

          <section className="bestsellers-section">
              <h3 className="section-title">Bestsellers from Across the Country</h3>
              <div className="products-grid">
                  <div className="product-card">
                      <button className="wishlist-btn"><i className="fa-solid fa-heart"></i></button>
                      <div className="product-img-wrapper">
                          <img src="/images/truffle_cake.png" alt="Rich Chocolate Truffle Cake" />
                      </div>
                      <h4>Rich Chocolate Truffle Cake</h4>
                      <div className="price-rating">
                          <div className="price-box">
                              <span className="current-price">₹500</span> <span className="old-price">₹600</span>
                          </div>
                          <div className="rating-box">
                              <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                              <span>500</span>
                          </div>
                      </div>
                      <button className="add-to-cart-btn"><i className="fa-solid fa-chevron-down"></i></button>
                  </div>
                  
                  <div className="product-card">
                      <button className="wishlist-btn"><i className="fa-solid fa-heart"></i></button>
                      <div className="product-img-wrapper">
                          <img src="/images/chocochip_cake.png" alt="Choco Chip Truffle Cake" />
                      </div>
                      <h4>Choco Chip Truffle Cake</h4>
                      <div className="price-rating">
                          <div className="price-box">
                              <span className="current-price">₹589</span> <span className="old-price">₹600</span>
                          </div>
                          <div className="rating-box">
                              <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                              <span>300</span>
                          </div>
                      </div>
                      <button className="add-to-cart-btn"><i className="fa-solid fa-chevron-down"></i></button>
                  </div>

                  <div className="product-card">
                      <button className="wishlist-btn"><i className="fa-solid fa-heart"></i></button>
                      <div className="product-img-wrapper">
                          <img src="/images/fruit_almond_cake.png" alt="Tropical Fruit N Almond Cake" />
                      </div>
                      <h4>Tropical Fruit N Almond Cake</h4>
                      <div className="price-rating">
                          <div className="price-box">
                              <span className="current-price">₹599</span> <span className="old-price">₹700</span>
                          </div>
                          <div className="rating-box">
                              <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                              <span>500</span>
                          </div>
                      </div>
                      <button className="add-to-cart-btn"><i className="fa-solid fa-chevron-down"></i></button>
                  </div>

                  <div className="product-card">
                      <button className="wishlist-btn"><i className="fa-solid fa-heart"></i></button>
                      <div className="product-img-wrapper">
                          <img src="/images/chocolate_slice.png" alt="Rich Butterscotch Crunch Cake" />
                      </div>
                      <h4>Rich Butterscotch Crunch Cake</h4>
                      <div className="price-rating">
                          <div className="price-box">
                              <span className="current-price">₹399</span> <span className="old-price">₹500</span>
                          </div>
                          <div className="rating-box">
                              <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                              <span>300</span>
                          </div>
                      </div>
                      <button className="add-to-cart-btn"><i className="fa-solid fa-chevron-down"></i></button>
                  </div>
              </div>
              <div className="view-all-wrapper">
                  <button className="btn-view-all">VIEW ALL</button>
              </div>
          </section>

          <section className="bottom-layout container">
              <div className="bottom-layout-left">
                  <h3 className="section-title">Our Promise</h3>
                  <p className="section-subtitle">There&apos;s no secret spell - only honest hard work!</p>
                  
                  <div className="promise-box">
                      <p className="promise-heading">A glimpse into our secret spell - our social world!</p>
                      <div className="promise-icons">
                          <div className="promise-item">
                              <div className="p-icon"><i className="fa-solid fa-truck-fast"></i></div>
                              <span>ON TIME<br />DELIVERY</span>
                          </div>
                          <div className="promise-item">
                              <div className="p-icon"><i className="fa-solid fa-cake-candles"></i></div>
                              <span>500+<br />DESIGNS</span>
                          </div>
                          <div className="promise-item">
                              <div className="p-icon"><i className="fa-solid fa-users"></i></div>
                              <span>2 CR+<br />ORDERS</span>
                          </div>
                          <div className="promise-item">
                              <div className="p-icon"><i className="fa-solid fa-fire-burner"></i></div>
                              <span>BAKED<br />FRESH</span>
                          </div>
                      </div>
                  </div>

                  <div className="ticket-box">
                      <div className="ticket-img-wrapper">
                          <i className="fa-solid fa-ticket fa-4x" style={{ color: "#DDAF42", transform: "rotate(-25deg)", filter: "drop-shadow(2px 4px 4px rgba(0,0,0,0.2))" }}></i>
                      </div>
                      <div className="ticket-content">
                          <h4>THE MAGICAL TICKET</h4>
                          <p>Add 3 reminders in your account.<br />Win offers worth Rs. 750</p>
                          <button className="btn-unlock">UNLOCK NOW</button>
                      </div>
                  </div>

                  <div className="social-box">
                      <div className="social-avatars">
                          <img src="https://i.pravatar.cc/100?img=1" className="avatar" alt="user" />
                          <img src="https://i.pravatar.cc/100?img=2" className="avatar" alt="user" />
                          <img src="https://i.pravatar.cc/100?img=3" className="avatar" alt="user" />
                          <img src="https://i.pravatar.cc/100?img=4" className="avatar" alt="user" />
                      </div>
                      <p>Follow us on social!</p>
                  </div>
              </div>

              <div className="bottom-layout-right">
                  <div className="gallery-grid">
                      <div className="gallery-img"><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop" alt="Chocolate Cake" /></div>
                      <div className="gallery-img"><img src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=300&h=300&fit=crop" alt="Cupcakes" /></div>
                      <div className="gallery-img has-overlay">
                          <img src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=300&h=300&fit=crop" alt="Brownies" />
                          <div className="overlay">Best Wishes!</div>
                      </div>
                      <div className="gallery-img"><img src="https://images.unsplash.com/photo-1519869325930-281384150729?w=300&h=300&fit=crop" alt="Cake Slice" /></div>
                      <div className="gallery-img"><img src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=300&h=300&fit=crop" alt="Baker" /></div>
                      <div className="gallery-img has-overlay">
                          <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop" alt="Pastries" />
                          <div className="overlay">Happy<br />Moments</div>
                      </div>
                  </div>
              </div>
          </section>
      </main>

      {/* Banner and Footer */}
      <div className="banner-fssai container">
          <p>Dakingo – Your Trusted FSSAI Certified Online Bakery for Every Celebration</p>
      </div>

      <footer className="main-footer container">
          <div className="footer-columns">
              <div className="footer-col brand-col">
                  <div className="logo">Dakingo</div>
                  <ul className="clean-list">
                      <li><a href="#">Our Story</a></li>
                      <li><a href="#">Contact Us</a></li>
                      <li><a href="#">Locate Stores</a></li>
                      <li><a href="#">Media</a></li>
                      <li><a href="#">Careers</a></li>
                  </ul>
              </div>
              <div className="footer-col">
                  <h5>KNOW US</h5>
                  <ul className="clean-list">
                      <li><a href="#">Contact Us</a></li>
                      <li><a href="#">Blog</a></li>
                  </ul>
              </div>
              <div className="footer-col">
                  <h5>NEED HELP</h5>
                  <ul className="clean-list">
                      <li><a href="#">Cancellation And Refund</a></li>
                      <li><a href="#">Privacy Policy</a></li>
                  </ul>
              </div>
              <div className="footer-col">
                  <h5>MORE INFO</h5>
                  <ul className="clean-list">
                      <li><a href="#">Terms And Policy</a></li>
                      <li><a href="#">Customer Checkout</a></li>
                  </ul>
              </div>
              <div className="footer-col">
                  <h5>MORE INFO</h5>
                  <ul className="clean-list">
                      <li><a href="#">Coupons &amp; Offers</a></li>
                      <li><a href="#">Download App</a></li>
                  </ul>
              </div>
          </div>

          <div className="footer-bottom">
              <div className="subscribe-box">
                  <input type="email" placeholder="Enter Email Address" />
                  <button className="btn-subscribe">SUBSCRIBE</button>
              </div>
              <div className="chat-help">
                  <div className="chat-icon"><i className="fa-solid fa-circle-arrow-down"></i></div>
                  <span>Hey, need any help?</span>
              </div>
          </div>
      </footer>
    </>
  );
}
