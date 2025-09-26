import React, { useEffect, useMemo, useCallback, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loadMoreItems } from "../../store/slices/contentSlice";
import ContentItem from "./ContentItem";
import "./ContentList.css";

// Layout or grid component
const ItemsGrid = React.memo(({ items }) => (
  <div className="items-grid">
    {items.map((item) => (
      <ContentItem key={item.id} item={item} />
    ))}
  </div>
));

// Loader component
const LoadingIndicator = () => (
  <div className="loading-more">
    <div className="loading-spinner"></div>
    Loading more items...
  </div>
);

const ContentList = () => {
  const dispatch = useDispatch();
  const { items, filters, pagination } = useSelector((state) => state.content);
  const [isLoading, setIsLoading] = useState(false);

  //  filtered items
  const filteredItems = useMemo(() => {
    console.log("Filtering items...");

    let filtered = [...items];

    // Filter by price
    if (filters.pricingOptions.length > 0) {
      filtered = filtered.filter((item) =>
        filters.pricingOptions.includes(item.pricingOption)
      );
    }

    // Filter by keyword
    if (filters.keyword) {
      const keywordLower = filters.keyword.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          (item.creator || "").toLowerCase().includes(keywordLower) ||
          (item.title || "").toLowerCase().includes(keywordLower)
      );
    }

    return filtered;
  }, [items, filters.pricingOptions, filters.keyword]);

  //  pagination
  const displayedItems = useMemo(() => {
    return filteredItems.slice(0, pagination.page * pagination.itemsPerPage);
  }, [filteredItems, pagination.page, pagination.itemsPerPage]);

  const hasMoreItems = displayedItems.length < filteredItems.length;

  // scroll handler
  const handleScroll = useCallback(() => {
    if (isLoading) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;

    if (scrollTop + clientHeight >= scrollHeight - 200 && hasMoreItems) {
      setIsLoading(true);
      dispatch(loadMoreItems());

      setTimeout(() => setIsLoading(false), 300);
    }
  }, [hasMoreItems, dispatch, isLoading]);

  // Scroll effect with cleanup
  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Reset loading state when items change
  useEffect(() => {
    setIsLoading(false);
  }, [displayedItems.length]);

  // style={{border: "2px solid red"}}

  return (
    <div>
      <h3 className="content-list-header">Contents List</h3>
       <div className="content-list">
     
      
        <ItemsGrid items={displayedItems} />

        {isLoading && <LoadingIndicator />}

        {filteredItems.length === 0 && (
          <div className="no-items">No items found matching your filters.</div>
        )}
      </div>
    </div>
  );
};

export default React.memo(ContentList);
