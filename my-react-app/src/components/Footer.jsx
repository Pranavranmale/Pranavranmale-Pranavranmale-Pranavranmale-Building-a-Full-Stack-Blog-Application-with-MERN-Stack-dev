import { memo } from 'react';

const Footer = () => {
  return (
    <div className='text-sm text-center bg-gray-50 py-4'>
      © Designed & Developed By: <a href="https://www.linkedin.com/in/pranav-ranmale/" className='font-bold'>Pranav Ranmale </a>
    </div>
  );
};

export default memo(Footer);