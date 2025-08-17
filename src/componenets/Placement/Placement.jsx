import React from 'react';
import SingleData from '../Singledata/SingleData';

const Placement = ({ cart, deleteItem }) => {
  return (
    <div className="text-5xl border-2 border-green-500 p-6 m-2 bg-green-300 shadow-2xl">
      <h3>Cart Items: {cart.length}</h3>
      {cart.map(singleCart => (
        <SingleData
          key={singleCart.id}
          singleCart={singleCart}
          deleteItem={deleteItem}
        />
      ))}
    </div>
  );
};

export default Placement;
