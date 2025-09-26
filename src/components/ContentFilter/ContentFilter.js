import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setPricingFilter,
  resetFilters,
} from "../../store/slices/contentSlice";
import "./ContentFilter.css";

const PRICING_OPTIONS = [
  { id: "paid", label: "Paid", value: 0 },
  { id: "free", label: "Free", value: 1 },
  { id: "viewOnly", label: "View Only", value: 2 },
];

const ContentFilter = () => {
  const dispatch = useDispatch();
  const { pricingOptions } = useSelector((state) => state.content.filters);

  const handlePricingOptionChange = (optionValue) => {
    const newOptions = pricingOptions.includes(optionValue)
      ? pricingOptions.filter((opt) => opt !== optionValue)
      : [...pricingOptions, optionValue];

    dispatch(setPricingFilter(newOptions));
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <div style={{ marginLeft: "10px", marginTop: "10px" }}>
      <h3 className="content-filter">Contents Filters</h3>
      <div className="pricing-options-horizontal" >
        <span className="options-label">Pricing Options </span>
        <div className="options-list-horizontal">
          {PRICING_OPTIONS.map((option) => (
            <label key={option.id} className="option-item-horizontal">
              <input
                type="checkbox"
                className="option-checkbox"
                checked={pricingOptions.includes(option.value)}
                onChange={() => handlePricingOptionChange(option.value)}
              />
              <span className="option-label">{option.label}</span>
            </label>
          ))}
          <div className="filter-btn">
            <button onClick={handleReset} className="reset-btn">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentFilter;
