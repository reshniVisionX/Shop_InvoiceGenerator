import React from 'react';

const RemoveProduct = ({ onRemove }) => {
    return (
        // This component is now essentially the "Clear All" button.
        // It's rendered in HomePage.jsx for the "Clear All" functionality.
        // We'll keep the name as is for now, but in a larger project,
        // you might rename it to something like ClearAllButton.
        <button className="clear-all-button" onClick={onRemove}>
            Clear All
        </button>
    );
};

export default RemoveProduct;