
/* eslint-disable react/prop-types */


function Stripe({ val }) {
  console.log(val); 
  return (
    <div className="min-w-[13rem] px-5 py-3 sm:min-w-[16rem] sm:px-7 lg:min-w-[20rem] lg:px-8 lg:py-4 border-t-[1px] border-b-[1px] border-r-[1px] border-zinc-600 flex items-center justify-between">
      <img className="h-5 max-w-[9rem] object-contain sm:h-6" src={val.url} alt={`Logo ${val.number}`} />
      <span className="text-white font-semibold text-lg">{val.number}</span>
    </div>
  );
}

export default Stripe;