import React from 'react';

const SingleData = ({ singleCart, deleteItem }) => {
    const { id, name, age, profession } = singleCart;

    return (
        <div className='border-4 border-blue-600 rounded-lg p-4 m-2 shadow-lg flex justify-between items-center'>
            <div>
                <h3 className='text-xl font-bold'>{name}</h3>
                <p className='text-gray-700'>{age}</p>
                <h4 className='text-blue-800'>{profession}</h4>
            </div>
            <button
                onClick={() => deleteItem(id)}
            
            >
                Delete
            </button>
        </div>
    );
};

export default SingleData;
