import asyncHandler from '../middleware/asyncHandler.js';
import Order from '../models/orderModel.js';




//@desc  create new order
//@desc post/api/orders
//@desc private
const addOrderItems = asyncHandler(async (req, res) => {
    const{
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice
    } = req.body;

    if(orderItems && orderItems.length === 0){
        res.status(400);
        throw new Error('no order items')
    }else{
        const order = new Order({
            orderItems: orderItems.map((x) => ({...x,
                product: x._id,
                _id: undefined
            })),
            user: req.user._id,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
        });
        const createdOrder = await order.save()
        res.status(201).json(createdOrder)
    }
});


//@desc  create new order
//@desc post/api/orders
//@desc private
const  getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({user: req.user._id});
    res.status(200).json(orders);
});


//@desc  create new order
//@desc post/api/orders
//@desc private
const  getOrderById= asyncHandler(async (req, res) => {
const  order = await Order.findById(req.params.id).populate('user', 'name email');
if(order){
    res.status(200).json(order)
}else{
  res.status(404);
  throw new Error('Order not found');
}
});



//@desc  Update order to paid
//@desc PUT/api/orders/:id/pay
//@desc private
const updateOrderToPaid = asyncHandler(async (req, res) => {
    const order =  await Order.findById(req.params.id);

    if(order){
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
            id: req.body.id,
            status: req.body.status,
            update_time : req.body.update_item,
            email_address: req.body.payer.email_address, 
        };
        const updateOrder = await order.save();

        res.status(200).json(updateOrder);
    }else{
        res.status(404);
        throw new Error('Order not found')
    }
});



//@desc  Update order to deliver
//@desc PUT/api/orders/:id/deliver
//@desc privateAdmin
const  updateOrderToDeliver = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if(order){
        order.isDelivered = true;
        order.deliveredAt = Date.now();

        const updateOrder = await order.save();
        res.send(200).json(updateOrder);
    }else{
        res.status(404)
        throw new Error('Order not found');
    }
});


//@desc  create new order
//@desc post/api/orders
//@desc private
const  getOrders = asyncHandler(async (req, res) => {
     const orders = await Order.find({}).populate('user', 'id name');
     res.status(200).json(orders);
});



 

export {
    addOrderItems,
    getMyOrders,
    getOrderById,
    updateOrderToPaid,
    updateOrderToDeliver,
    getOrders,
};