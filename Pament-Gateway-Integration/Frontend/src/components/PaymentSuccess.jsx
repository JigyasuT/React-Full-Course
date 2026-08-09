// import React from "react";
// import { useLocation } from "react-router-dom";

// const PaymentSuccess = () => {
//   const query = new URLSearchParams(useLocation().search);
//   const reference = query.get("reference");
//   return (
//     <div>
//       <h1>Payment Successful</h1>
//       <p>Successfull ! Thank You for your payment</p>
//       {reference && <p> <strong>Reference ID: {reference}</strong> </p> }
//     </div>
//   );
// };

// export default PaymentSuccess;

import React from "react";
import { Link, useLocation } from "react-router-dom";

const PaymentSuccess = () => {
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const reference = query.get("reference");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Top Section */}
          <div className="px-6 sm:px-8 pt-10 pb-8 text-center">
            {/* Animated Check Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-green-100">
                <div className="absolute inset-0 rounded-full bg-green-200 animate-ping opacity-30" />

                <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-green-500 shadow-lg">
                  <svg
                    className="w-9 h-9 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Payment Successful!
            </h1>

            <p className="mt-3 text-sm sm:text-base text-gray-500 leading-relaxed">
              Thank you for your payment. Your transaction has been completed
              successfully.
            </p>

            {/* Reference ID */}
            {reference && (
              <div className="mt-7 rounded-xl bg-gray-50 border border-gray-200 p-4 text-left">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Payment Reference
                </p>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="text-sm sm:text-base font-semibold text-gray-800 break-all">
                    {reference}
                  </p>

                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(reference)}
                    className="shrink-0 rounded-lg bg-white border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition"
                  >
                    Copy
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100" />

          {/* Bottom Actions */}
          <div className="px-6 sm:px-8 py-6 bg-gray-50">
            <Link
              to="/"
              className="flex items-center justify-center w-full rounded-xl bg-green-600 px-5 py-3 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-green-700 active:scale-[0.98] transition-all duration-200"
            >
              Continue Shopping
            </Link>

            <p className="mt-4 text-center text-xs text-gray-400">
              A confirmation of your payment has been recorded.
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          Thank you for choosing us ❤️
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
