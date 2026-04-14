"use client";

import { basePath } from '../../../next.config';

const Loader = () => {

  return (
    <div id="loader" className="loader">
      <img src={`${process.env.NODE_ENV === 'production' ? basePath : ''}/assets/images/media/loader.svg`} alt="Loading..." />
    </div>
  )
};

export default Loader;
