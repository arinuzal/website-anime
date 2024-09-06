const Pagination = ({ page, lastPage, setPage }) => {
  
  const handlePageChange = (newPage) => {
    setPage(newPage);
    scrollTop();
  };

  const scrollTop = () => {
    scrollTo({
      behavior: "smooth",
      top: 0,
    });
  };

  const generateButton = (pageNumber, onClickHandler) => (
    <button
      className="hover:text-color-accent transition-all"
      onClick={onClickHandler}
    >
      {pageNumber}
    </button>
  );

  return (
    <div className="flex justify-center items-center pt-12 px-2 gap-3 text-color-primary text-2xl">
      <p>Pages</p>

      {/* Tombol Prev */}
      {page > 1 && generateButton('Prev', () => handlePageChange(page - 1))}

      {/* Tombol Halaman Pertama */}
      {page > 1 && generateButton(1, () => handlePageChange(1))}

      {/* Elipsis Jika Jauh dari Halaman Awal */}
      {page > 4 && <p>...</p>}

      {/* Tombol Halaman Sebelumnya */}
      {page > 3 && generateButton(page - 2, () => handlePageChange(page - 2))}
      {page > 2 && generateButton(page - 1, () => handlePageChange(page - 1))}

      {/* Halaman Saat Ini */}
      <p className="text-color-accent font-bold">{page}</p>

      {/* Tombol Halaman Selanjutnya */}
      {page < lastPage - 1 && generateButton(page + 1, () => handlePageChange(page + 1))}
      {page < lastPage - 2 && generateButton(page + 2, () => handlePageChange(page + 2))}

      {/* Elipsis Jika Jauh dari Halaman Terakhir */}
      {page < lastPage - 3 && <p>...</p>}

      {/* Tombol Halaman Terakhir */}
      {page < lastPage && generateButton(lastPage, () => handlePageChange(lastPage))}

      {/* Tombol Next */}
      {page < lastPage && generateButton('Next', () => handlePageChange(page + 1))}
    </div>
  );
};

export default Pagination;