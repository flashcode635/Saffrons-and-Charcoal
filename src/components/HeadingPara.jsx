export default function HeadingPara({ title,para,children,dark }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 ">
      <div className="text-center">
        <h2 className={`text-3xl font-extrabold font-montserrat sm:text-5xl ${ dark?"text-white":"text-black"}`}>
            {title}
        </h2>
        <p className={`para mt-3 max-w-2xl mx-auto 
            text-gray-500 sm:mt-4`}>
            {para}
        </p>
      </div>

      {children}
    </div>
  );
}
