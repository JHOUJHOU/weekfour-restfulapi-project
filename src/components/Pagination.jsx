function Pagination({ pagination, changePage }) {
  const handleClick = (e, page) => {
    e.preventDefault();
    changePage(page);
  };

  if (!pagination || !pagination.total_pages || pagination.total_pages <= 1) {
    return null;
  }

  return (
    <nav aria-label="Page navigation">
      <ul className="pagination justify-content-center mt-4">
        {/* 上一頁 */}
        <li className={`page-item ${!pagination.has_pre ? 'disabled' : ''}`}>
          <a 
            className="page-link" 
            href="#" 
            aria-label="Previous"
            onClick={(e) => pagination.has_pre && handleClick(e, pagination.current_page - 1)}
          >
            <span aria-hidden="true">&laquo;</span>
          </a>
        </li>

        {/* 頁數 */}
        {Array.from({ length: pagination.total_pages }, (_, i) => i + 1).map((page) => (
          <li 
            key={page} 
            className={`page-item ${pagination.current_page === page ? 'active' : ''}`}
          >
            <a 
              className="page-link" 
              href="#"
              onClick={(e) => handleClick(e, page)}
            >
              {page}
            </a>
          </li>
        ))}

        {/* 下一頁 */}
        <li className={`page-item ${!pagination.has_next ? 'disabled' : ''}`}>
          <a 
            className="page-link" 
            href="#" 
            aria-label="Next"
            onClick={(e) => pagination.has_next && handleClick(e, pagination.current_page + 1)}
          >
            <span aria-hidden="true">&raquo;</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;