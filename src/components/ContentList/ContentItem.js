import React from "react";
import "./ContentItem.css";

const PricingLabel = React.memo(({ pricingOption, price }) => {
  switch (pricingOption) {
    case 0:
      return <span className="price-paid">${price}</span>;
    case 1:
      return <span className="price-free">FREE</span>;
    case 2:
      return <span className="price-view-only">View Only</span>;
    default:
      return null;
  }
});

const ContentItem = React.memo(({ item }) => {
  if (!item) return null;

  return (
    <div className="content-item">
      <div className="item-image">
        <img src={item.imagePath} alt={item.title} loading="lazy" />
      </div>
      <div className="item-details">
        <div className="user-name">{item.creator}</div>
        <div className="item-title">{item.title}</div>
        <PricingLabel pricingOption={item.pricingOption} price={item.price} />
      </div>
    </div>
  );
});

export default ContentItem;
