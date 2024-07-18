import React, { useEffect } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Col, Button } from 'react-bootstrap';
import FormContainer from '../components/FormContainer.jsx'
import CheckoutSteps from '../components/CheckoutSteps.jsx';
import { savePaymentMethod, saveShippingAddress } from '../slices/cartSlice.js';
import { useDispatch, useSelector } from 'react-redux';


const PaymentScreen = () => {

    const[paymentMethod, setPaymentMethod] = useState('Paypal');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cart = useSelector((state)=>state.cart);
    const {shippingAddress} = cart;

    useEffect(() => {
        if(!shippingAddress){
            navigate('/shipping');
        }
    },[shippingAddress, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod));
        navigate('/placeorder');
    }

  return (
     <FormContainer>
        <CheckoutSteps step1 step2 step3/>
        <h1>Payment</h1>
        <Form onSubmit={submitHandler}>
        <Form.Group>
            <Form.Label as='legend'>Select Method</Form.Label>
            <Col>
            <Form.Check
            type= 'radio'
            className='my-2'
            label = 'Paypal'
            id='Paypal'
            name= 'PaymentMethod'
            value='paypal'
            checked
            onChange = {(e) => setPaymentMethod(e.target.value)}></Form.Check>
            </Col>
            <Button type='submit' variant='primary'>
                continue
            </Button>
        </Form.Group>
        </Form>
     </FormContainer>
  )
}

export default PaymentScreen
