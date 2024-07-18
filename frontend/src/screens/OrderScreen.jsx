import { Link, useParams } from "react-router-dom";
import {Row, Col, Card, ListGroup, Image, Button } from 'react-bootstrap';
 import { useSelector } from "react-redux";
import { toast } from 'react-toastify';
import Message from "../components/Message.jsx";
import Loader from "../components/Loader.jsx";
import { useGetOrderDetailsQuery,
    useDeliverOrderMutation
 } from "../slices/orderApiSlices.js";

import React from 'react'


const OrderScreen = () => {

    const {id: orderId} = useParams();

const {data: order,
    refetch,
    isLoading,
    error,
} = useGetOrderDetailsQuery(orderId);

const { userInfo } = useSelector((state) => state.auth);


const [deliverOrder, {isLoading: loadingDeliver}] = useDeliverOrderMutation();

const deliverOrderHandler = async () => {
    try {
        await deliverOrder(orderId);
        refetch();
    } catch (err) {
        toast.error(err?.data?.message || err.message)
    }
}

console.log(order);

  return (
     isLoading ? (
        <Loader/>
     ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
     ) : (
        <>
        <h1>order: {orderId}</h1>
        <Row>
            <Col md={8}>
            <ListGroup variant="flush">
                <ListGroup.Item>
                    <h2>Shipping</h2>
                    <p>
                        <strong>Name : </strong>{order.user.name}
                    </p>
                    <p>
                        <strong>Email: </strong>{order.user.email}
                    </p>
                    <p>
                        <strong>Address:</strong>
                        {order.shippingAddress.address},{order.shippingAddress.city},{' '},
                        {order.shippingAddress.postalCode},{''},
                        {order.shippingAddress.country}
                    </p>
                    {order.isDelivered ? (
                        <Message variant='success'>
                            Delivered on {order.deliveredAt}
                        </Message>
                    ) : (
                        <Message variant='danger'>
                            Not delivered
                        </Message>
                    )}
                </ListGroup.Item>

                <ListGroup.Item>
                    <h2>Payment Method</h2>
                    <p>
                        <strong>Method:</strong>
                        {order.paymentMethod}
                    </p>
                    {order.isPaid ? (
                        <Message variant='success'>
                            Paid on {order.paidAt}
                        </Message>
                    ) : (
                        <Message variant='danger'>
                            Not Paid
                        </Message>
                    )}
                </ListGroup.Item>

                <ListGroup.Item>
                    <h2>Order items</h2>
                    {order.orderItems.map((item, index)=>(
                        <ListGroup.Item key={index}>
                            <Row>
                                <Col md={1}>
                                <Image src={item.image} alt={item.name} fluid rounder/>
                                </Col>

                                <Col>
                                <Link to={`/product/${item.product}`}>
                                {item.name}
                                </Link>
                                </Col>

                                <Col md={4}>
                                {item.qty} * ${item.price} = ${item.qty * item.qty}
                                </Col>
                            </Row>
                        </ListGroup.Item>
                    ))}
                </ListGroup.Item>
            </ListGroup>
            </Col>
           
            <Col md={4}>
            <Card>
                <ListGroup variant="flush">
                    <ListGroup.Item>
                        <h2>Order Summary</h2>
                    </ListGroup.Item>

                    <ListGroup.Item>
                        <Row>
                            <Col>Items</Col>
                            <Col>${order.itemsPrice}</Col>
                        </Row>

                        <Row>
                            <Col>Shipping</Col>
                            <Col>${order.shippingPrice}</Col>
                        </Row>

                        <Row>
                            <Col>Tax</Col>
                            <Col>${order.taxPrice}</Col>
                        </Row>

                        <Row>
                            <Col>Total</Col>
                            <Col>${order.totalPrice}</Col>
                        </Row>
                    </ListGroup.Item>

                    { loadingDeliver && <Loader/>} 
                    {userInfo && userInfo.isAdmin && userInfo.isPaid && !order.isDelivered && (
                        <ListGroup.Item>
                            <Button type='button' className= 'btn btn-block'
                            onClick={deliverOrderHandler}>
                                Mark As Delivered
                            </Button>
                        </ListGroup.Item>
                    )}
                </ListGroup>
            </Card>
            </Col>
        </Row>
        </>
     )
  )
}

export default OrderScreen
