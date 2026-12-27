export default function Info() {
  return(
    <section  className="info">
      <div className="info__text">
        <p className="info__text__name">Quan Hoang</p>
        <p className="info__text__jobtitle">Frontend Developer</p>
        <a className="info__text__link" href="https://i-likecats.github.io/Portfolio3.0/" target="_blank">My Portfolio</a>
        <div className="info__text__wrapper">
          <a href="mailto:quanhpublic@gmail.com">
            <button className="info__text__emailbutton">
              <svg className="info__text_emailbutton__img" width="122" height="135" viewBox="0 0 122 135" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.2183 39.717L61 66.7035L109.782 39.717C109.601 36.2775 108.239 33.0445 105.974 30.6803C103.709 28.316 100.714 26.9994 97.6 27H24.4C21.2865 26.9994 18.2905 28.316 16.0258 30.6803C13.7611 33.0445 12.3989 36.2775 12.2183 39.717Z" fill="#1E1F26"/>
              <path d="M109.8 54.7965L61 81.7965L12.2 54.7965V94.5C12.2 98.0804 13.4854 101.514 15.7733 104.046C18.0613 106.578 21.1644 108 24.4 108H97.6C100.836 108 103.939 106.578 106.227 104.046C108.515 101.514 109.8 98.0804 109.8 94.5V54.7965Z" fill="#1E1F26"/>
              </svg>
              <p className="info__text__emailbutton__p">Email</p>
            </button>
          </a>
          <a href="#" id="linkedin">
            <button className="info__text_Linkedinbutton">
              <svg className="info__text_Linkedinbutton__img"
              width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.7143 1.33334H2.28275C1.75894 1.33334 1.33334 1.76489 1.33334 2.29465V13.7054C1.33334 14.2351 1.75894 14.6667 2.28275 14.6667H13.7143C14.2381 14.6667 14.6667 14.2351 14.6667 13.7054V2.29465C14.6667 1.76489 14.2381 1.33334 13.7143 1.33334ZM5.36311 12.7619H3.38691V6.39882H5.36608V12.7619H5.36311ZM4.37501 5.52977C3.74108 5.52977 3.22918 5.01489 3.22918 4.38394C3.22918 3.75299 3.74108 3.23811 4.37501 3.23811C5.00596 3.23811 5.52084 3.75299 5.52084 4.38394C5.52084 5.01787 5.00894 5.52977 4.37501 5.52977V5.52977ZM12.7708 12.7619H10.7947V9.66668C10.7947 8.92858 10.7798 7.97918 9.76787 7.97918C8.73811 7.97918 8.58037 8.78275 8.58037 9.61311V12.7619H6.60418V6.39882H8.50001V7.26787H8.5268C8.79168 6.76787 9.43751 6.24108 10.3988 6.24108C12.3988 6.24108 12.7708 7.55953 12.7708 9.27382V12.7619V12.7619Z" fill="white"/></svg>
              <p className="info__text_Linkedinbutton__p">LinkedIn</p>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}