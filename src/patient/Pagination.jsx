const Pagination = ({ current, total, onPageChange }) => {
    if (total <= 1) return null; // No pagination if only 1 page

    const pages = [];
    for (let i = 1; i <= total; i++) {
        pages.push(i);
    }

    return (
        <div className="flex justify-center mt-6 space-x-2">
            {current > 1 && (
                <button
                    onClick={() => onPageChange(current - 1)}
                    className="px-3 py-1 border rounded hover:bg-gray-200"
                >
                    Prev
                </button>
            )}

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`px-3 py-1 border rounded ${page === current ? "bg-blue-600 text-white" : "hover:bg-gray-200"
                        }`}
                >
                    {page}
                </button>
            ))}

            {current < total && (
                <button
                    onClick={() => onPageChange(current + 1)}
                    className="px-3 py-1 border rounded hover:bg-gray-200"
                >
                    Next
                </button>
            )}
        </div>
    );
};

export default Pagination;


 

// const Pagination = ({ current, total, onPageChange }) => {
//   if (total <= 1) return null; // No pagination if only 1 page

//   // সব pages array বানানো
//   const pages = Array.from({ length: total }, (_, i) => i + 1);

//   // শুধু প্রথম 20 টা page দেখানো
//   const limitedPages = pages.slice(0, 18);

//   return (
//     <div className="flex justify-center mt-6 space-x-2 flex-wrap">
//       {current > 1 && (
//         <button
//           onClick={() => onPageChange(current - 1)}
//           className="px-3 py-1 border rounded hover:bg-gray-200"
//         >
//           Prev
//         </button>
//       )}

//       {limitedPages.map((page) => (
//         <button
//           key={page}
//           onClick={() => onPageChange(page)}
//           className={`px-3 py-1 border rounded ${
//             page === current ? "bg-blue-600 text-white" : "hover:bg-gray-200"
//           }`}
//         >
//           {page}
//         </button>
//       ))}

//       {/* যদি total > 20 হয় তাহলে শেষের দিকে ... আর Last Page দেখানো */}
//       {total > 20 && (
//         <>
//           <span className="px-2">...</span>
//           <button
//             onClick={() => onPageChange(total)}
//             className={`px-3 py-1 border rounded ${
//               current === total
//                 ? "bg-blue-600 text-white"
//                 : "hover:bg-gray-200"
//             }`}
//           >
//             {total}
//           </button>
//         </>
//       )}

//       {current < total && (
//         <button
//           onClick={() => onPageChange(current + 1)}
//           className="px-3 py-1 border rounded hover:bg-gray-200"
//         >
//           Next
//         </button>
//       )}
//     </div>
//   );
// };

// export default Pagination;
