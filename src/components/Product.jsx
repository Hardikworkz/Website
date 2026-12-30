/* eslint-disable react/prop-types */
import Button from "./Button";

function Product({ val, mover, count }) {
  return (
    <div className="w-full py-12 min-h-[18rem] sm:min-h-[20rem] lg:h-[23rem] lg:py-20 text-white">
      <div onMouseEnter={()=>{mover(count)}} className="productitems content-shell flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <h1 className="text-4xl sm:text-5xl capitalize font-medium">{val.title}</h1>
        <div className="dets w-full md:w-[48%] lg:w-2/4">
          <p className="mb-6 text-sm leading-6 text-zinc-300 sm:text-base sm:mb-10">{val.description}</p>
          <div className="flex items-center gap-5">
            {val.live && <Button title='Live Project' />}
            {val.case && <Button title="Case Study" />}
          </div>
          <video
            className="mt-7 aspect-video w-full rounded-2xl object-cover md:hidden"
            src={val.video}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>
    </div>
  );
}

export default Product;