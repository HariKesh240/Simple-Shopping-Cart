import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Navigation from "../components/Navigation";
import Carousel from "react-bootstrap/Carousel";
import Image from "react-bootstrap/Image";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Col, Container, Row } from "react-bootstrap";
import Footer from "../components/Footer";



const ProductList = () => {
  const { addToCart, products, text } = useContext(CartContext);
  return (
    <div>
      <Navigation />
      <Carousel>
        <Carousel.Item className="ratio ratio-21x9">
          <Image src="https://i.pinimg.com/1200x/92/d7/39/92d73993a7756460481ffc317b9d108f.jpg" />
          <Carousel.Caption></Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item className="ratio ratio-21x9">
          <Image src="https://i.pinimg.com/1200x/07/06/32/07063292001f3a5032add54897f67b5c.jpg" />
          <Carousel.Caption></Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item className="ratio ratio-21x9">
          <Image src="https://i.pinimg.com/1200x/95/f9/16/95f916f0e120311e8c76893a412e3077.jpg" />
          <Carousel.Caption></Carousel.Caption>
        </Carousel.Item>
      </Carousel>



      {/* Conatiner Starts */}
      <Container>

      <h4 className="mt-5 fw-bold">Continue Your Shopping</h4>

      {/* Card products */}
        <Row className="mt-4 border border-dark rounded p-5">

          {/* Extracting all product*/}
          {products.map((product) => (

            // Using Col to separate the products with equal spaces
            <Col key={product.id}>
              <Card style={{ width: "18rem" }} className="shadow">
                <Card.Img variant="top" src={product.prodImg} />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>
                    {text(product.description, 60)}
                  </Card.Text>
                    <h3 className="mt-3 mb-3">₹{product.price}</h3>
                  <Button className="rounded-pill" variant="warning" onClick={()=> addToCart(product)} >Add To Cart</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <Footer/>
    </div>
  );
};

export default ProductList;
