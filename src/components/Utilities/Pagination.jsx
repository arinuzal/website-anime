const Pagination = ({ page, lastPage, setPage }) => {
  const handlePrevPage = () => {
    setPage((prevState) => prevState - 1);
    scrollTop();
  };

  const handleNextPage = () => {
    setPage((prevState) => prevState + 1);
    scrollTop();
  };

  const scrollTop = () => {
    scrollTo({
      behavior: "smooth",
      top: 0,
    });
  };

  const linkNumberDefault = () => {
    setPage((numberState) => numberState - numberState + 1);
    scrollTop();
  };

  const linkNumberPrev1 = () => {
    setPage((numberState) => numberState - 1);
    scrollTop();
  };

  const linkNumberPrev2 = () => {
    setPage((numberState) => numberState - 2);
    scrollTop();
  };


  const linkNumberNext1 = () => {
    setPage((numberState) => numberState + 1);
    scrollTop();
  };

  const linkNumberNext2 = () => {
    setPage((numberState) => numberState + 2);
    scrollTop();
  };

  const linkNumberLastPage = () => {
    setPage((numberState) => numberState - numberState + lastPage)

    // lastPage()
    scrollTop();
  };

  return (
    <div className="flex justify-center items-center py-5 px-2 gap-3 text-color-primary text-2xl">

      <p>Pages</p>
 
      { page <= 1 ? null : (
        <button
          className="hover:text-color-accent transition-all"
          onClick={ handlePrevPage }
        >
          Prev
        </button>
      )}

      { page <= 1 ? null : (
        <button
          className="hover:text-color-accent transition-all"
          onClick={ linkNumberDefault }
        >
          { page - page + 1 }
        </button>
      )}

      { page <= 4 ? null : <p>...</p> }

      { page <= 3 ? null : (
        <button
          className="hover:text-color-accent transition-all"
          onClick={ linkNumberPrev2 }
        >
          { page - 2 }
        </button>
      )}

      { page <= 2 ? null : (
        <button
          className="hover:text-color-accent transition-all"
          onClick={ linkNumberPrev1 }
        >
          { page - 1 }
        </button>
      )}

      <p className="text-color-accent font-bold">{ page }</p>

      { page >= lastPage - 1 ? null : (
      <button
        className="hover:text-color-accent transition-all"
        onClick={ linkNumberNext1 }
      >
        { page + 1 }
      </button>
      )}

      { page >= lastPage - 2 ? null : (
      <button
        className="hover:text-color-accent transition-all"
        onClick={ linkNumberNext2 }
      >
        { page + 2 }
      </button>
      )}
      
      { page >= lastPage - 3 ? null : (<p>...</p>) }

      { page >= lastPage ? null : (
      <button
        className="hover:text-color-accent transition-all"
        onClick={ linkNumberLastPage }
      >
        { lastPage }
      </button>
      )}

      { page >= lastPage ? null : (
        <button
          className="hover:text-color-accent transition-all"
          onClick={ handleNextPage }
        >
          Next
        </button>
      )}
    </div>
  );
};
export default Pagination;
