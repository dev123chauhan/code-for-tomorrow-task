import { Pagination as BSPagination } from "react-bootstrap";
import {  ChevronRight } from "lucide-react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const items = [];

  let startPage = Math.max(1, currentPage - 1);
  let endPage = Math.min(totalPages, startPage + 2);

  if (endPage - startPage < 2) {
    startPage = Math.max(1, endPage - 2);
  }

  for (let number = startPage; number <= endPage; number++) {
    items.push(
      <BSPagination.Item
        key={number}
        active={number === currentPage}
        onClick={() => onPageChange(number)}
        className="custom-page"
      >
        {number}
      </BSPagination.Item>
    );
  }


  items.push(
    <BSPagination.Next
      key="next"
      disabled={currentPage === totalPages}
      onClick={() => onPageChange(currentPage + 1)}
    >
      <ChevronRight size={18} />
    </BSPagination.Next>
  );

  return (
    <BSPagination className="justify-content-center mt-4 custom-pagination">
      {items}
    </BSPagination>
  );
};

export default Pagination;
