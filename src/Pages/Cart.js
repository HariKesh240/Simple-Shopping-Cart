import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { Alert, Button, Col, Container, Row } from 'react-bootstrap';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Cart = () => {
    const{cart, removeFromCart} = useContext(CartContext);
    const totalamt = cart.reduce((acc,item) => acc + Number(item.price),0);
    
  return (
    <div>
      <Navigation />
      {/* Container */}
      <Container className='mt-5'>
        <h2 className='fw-bold'>My Cart</h2>

        {/* Empty Cart */}
        {cart.length === 0 && (
          <h4 className='fw-bold mt-5'><Alert variant="warning"><Alert.Heading>Product Not Yet Added!</Alert.Heading></Alert></h4>
        )}
        
        {/* Cart */}
        {cart.map((item, index) =>(
          <Row key={`${item.id}-${index}`} className='border border-dark p-3 rounded mt-5 shadow-sm'>
              <Col md={4}>
                <img className='img-fluid' src={item.prodImg} alt='img'  />
              </Col>
              <Col md={8} className='mt-3'>
                  <h2>{item.name}</h2>
                  <p className='mt-3'>{item.description}</p>
                  <h4 className='mt-5'>₹{item.price}</h4>
                    <Button className='rounded-pill mt-2' variant='warning' onClick={()=>removeFromCart(index)}>Remove Item</Button>
              </Col>
            </Row>
        ))}
        {cart.length!==0 && (
          <>
          <hr />
          <h5 className='mb-5'>Total Amount : ₹{totalamt}</h5>
          </>
        )}
        </Container>
        <Footer/>
    </div>
  )
}

export default Cart