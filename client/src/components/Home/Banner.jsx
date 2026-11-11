const Banner = () => {
  return (
    <div className="w-full py-2.5 font-medium text-sm text-slate-800 text-center bg-[linear-gradient(90deg,#F2F9EE_0%,#FAF7F2_50%,#FAF7F2_100%)] border-b border-stone-200/60">
      <p className="flex items-center justify-center gap-2">
        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white bg-emerald-600 shadow-sm">
          New
        </span>
        <span className="text-slate-700 font-medium">AI Feature Added</span>
      </p>
    </div>
  );
};

export default Banner;