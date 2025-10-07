import React from "react";
import Feed from "../feed/Feed";
import Rightbar from "../rightbar/Rightbar";
import Sidebar from "../sidebar/Sidebar";
import Topbar from "../topbar/Topbar";
import "./Profile.css";
// import imag1 from "../../../public/img1.jpg";

const Profile = () => {
  return (
    <>
      <Topbar />
      <div className="profile">
        <Sidebar />
        <div className="profileright">
          <div className="profilerighttop">
            <div className="profilecover">
              <img
                src="https://media.istockphoto.com/id/1405961113/photo/businessman-with-mobile-smartphone-in-hand-paying-online-shopping-on-virtual-interface-global.webp?b=1&s=170667a&w=0&k=20&c=NHc0M508MQ6pq664OFA0YX7f1SdfL2pJstit0sdmcVg="
                className="profilecoverimg"
                alt="no_image"
              />
              {/* <img src='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAH8AfwMBIgACEQEDEQH/xAAcAAACAwEBAQEAAAAAAAAAAAAFBgMEBwIBAAj/xAA4EAACAQMCAwUFCAEEAwAAAAABAgMABBEFIQYSMSJBUWFxExSBkbEHIzJCocHR8PEVUnLhM0Oi/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQIDBAAF/8QAJBEAAgICAgAGAwAAAAAAAAAAAAECEQMxEiEEIjJBQmETI0P/2gAMAwEAAhEDEQA/AK1eELXma8qQ597NG6qK4a1ib8oqRa7FccUJdOQ/h2qq+mN+WjDVyNqFnAF7CVOmajK3UfjgUx7Y3qteTQ28ZaQDPcPGusKAnvksf4xUU2qdwberF0wkgMzLGkRP/kkGM+SihE/D1zeRvPYyM5QZMbKUYDrkKdzRSsNpbJkuBdthX5s91FbaFIE5j1oGtvF7nBu0czph2BwefJH7Cqh1HULOZY5XM8X4u1ueX1ouDF5IZncyNjuqWJcCoLdklRHQ5VlDA+INXEFIMiSMVKBmuUG1Sr0pRz3mFCtQ1kWsyxqMk1Qhvp2B7XyoV9/dakvZZ2zgKBkn4VUkM8WrsVBMe3pVhNYhx2xy+ZqcaLqEEEZmsJhkDbkyfj4Uu8Tytp7pBLalEJAlYjpnfGPSht0H7GBdVspHKCdQw6g7fXrUy3ETDKyIR/yFJ+haONT1Z/cEWVViLODJ2cH4ZB8jt1xVW6T3C/minXlaIheQfmb+K5qnR0VasbNS1q2soshg7nYAeNCYmNxzXmqEhP8A1wg9T3Z/ihCSqHW4mfMn5R4VZsle8u1mmOYIjkDuY0KsbSD8015b2QkWENey5WBFXePI2x4HG5+XquDSOIdOuFu2kuBOSDkuSXPrWvcM6NH7vBeXAWWVxzf8c70w3thBcw8rRrt5VOeZp1EtDAnG5H55uHvI7oNdwtAM5y22T1J28yasNIssDZAKt3eXnWsaro9pIvsriJZEboT3Vm+vaTZ2d0RC5xnYK3d3fWrQnZCeLjoC6Xf3NkRDzLKMnEJGCBnuNN9jPHdxc8Z9R3ike7sXgu1kR2ZMjDMd/wDujum3LQ3CP0OeSVfDzoyjaEToZgO6uwK5BzvXWaiVTGS04G0i0b70XE5zuJJMD9APrR7S9NsLGQJp9rBA570TtH1PWpNQn57qU9MnpXWlyAT85ICqM1oohZNfaeY1afZid35frWUa/qCS8QLOkUXupc20uZN5m8CDsNgcEnfFadrXEtpZxlHkHMQQFG5I9KxjXbduaX/SjKYJmHNFI42AOQfgaRYkp8in5Hw4mn8GaRp8VpKulwCP2h9o+eo5gDjPlmsw+0GAR68zgbhdx3Cnb7ML2eGO7tbqQNK+GUg9FwFA+AUUsfaHE0OrFypIbs7jbNS/oWr9fQo2du1xMM5b0p40zhbVp4lW2teaRxlSdkHhv3ChHC/sVjSW6jDM06gKo6rnet10C7tZNPHuoVVTZ1X8tB5PNQ/4vLyFos/DFhb2bsssiL2hnGfSrljxLZ3sQjIe3uDsscoxzeh76rcb6V7zcwXYLvAMGQIcECkzT70XF3PpN5E6DLNbyt1GD2SCO8VJLtss9Khn4muCli8yg/d71lGpXouLxGkAaN9jt51pmq3btw3NNdIA4i7Y7s9D+tY4JOZW5eiufgDV8S2Z8z0MNvAlxGF3PJ0J6kH+iq15H7HkmXbojftXeiuWcKxxkFT5Z3B+dW7qP3hJoj0ZT8xWhGR9MKaZcrcWquCPCrmRSJp015A72sbBXB6N30bsdUlV2huey4qMo0ykWapKzyOfZENk9OlLnG2sX+lRrZ2D9s9qWaIc4Uf8ugNOPD+lw3k7C6UCMDJVeh9aOz8L6bM55FaIkdEII/WquVEkYNbSyTJ7SV2d23LMck13Idq0fXuENNs7kRxRjlK57PZx8qEPwtYkAAyozNjIb/quvoIj219c6HqEWpxyNIiMA8PTKnY7/rT1xTFHr3DEWpaXGZZZAO13R7jc+Y3pZ1zRhZRnlnEpdfu4ivaYnI9Mbbmo/sw1660m8vbWWRH07mAZWYD7xjjC57jg/HHjUZq/MjVil8X7lqHhmaJbVoFcyRZ2A3P/AHTjptzaw2EglSSG/CcpU5XmHiB/PSjkGp6fckhGyy/7xhqqahFFd8uSDy9PKsjkejz8ig1oK6FcxvZRrKwY4wc1S1TTbFZPapEg3zsKoQxG3GznFV7/AFEJG3O+FUZJJ6Cui+qIzXdpgXju7htuH7hGOPaDkA8c1j04NrKrg5Rhv508axBe8Xzclv8Ad26N2C3f50F4g0B9NhCTSCQrGG5gMb+H0+dacUox6ezLmjKXfsV9LlMdwFA22I+eD9aOe0AmGTtgH1HQ/WlvSeZRzNnCEfDfemW9QR+wk2weZN/XH99K0LZmloFXtt7O951/EvU+Ipm0ex0/VdWSNl5isPPK3N0zsAP73UAdhMuQ3bVSpz/8n6Ue4LkRIhJysJhlXJ/Ss3i24w5I0+DUXKpGtaA5jRnOxY7CjMdzkkg7d/h/fgKynSuNmwFu7cqe9ojkfI0x2fFWnTkKt5EjE4CyHkOfLNaH9mSgtrb+1uix8AOtDZ8Kue9VLCrUzGchgQdtiDQzV0dLO6ZThjHyr6kgD61zkqCotsRuK5WnDywNiSVTDBvjCjq/oDms0uJeVjDF2YlPpzHxNaGQb3ULhQ2IziFNuiKcbepyflS5xDwvLbSsbEtdRIgaSXkI7W+ceQ239aEB59dBzhPX4NVaOx1q4ltrhezDfRdTt0Yd5+vrRyPUtTtbqS2mxKY8YZduYHocVmccIS1KjBZVOceJoxwbPLbagwk5mEiglX6nvB38qjlxKm0acXiG6jId7niC5RDmFyR3UlcQcQandSFFTljByVznPrTTr1/DDaMVCjbfNJtuDctJJIoCnqTtmlwQT7YfETrQbuftDcWEaWelxQSruxZsqNu4DFLp1W81RrqfUZmkCxkqvRVznoP6arS25nkKwIFQHct31YtdOLwNErcsb7ySkdAO6tKxxWkZJZJSVNkNneIvPGfxOjfPr+1GtTulm0xWj/EjK4GfLH0NA7y1EBT2IbGTljXVtI3uxiY7fho6Auy/aSF3VwdyN/Ojmjym2vnXOEdcjwzjFLGkvhwM4GcCjN1Jywq67Oh39KnkhzjQ+OXGVhKxiy5FUtVQxykYorYY9qaoa+MSZqxEn0DW9RsNrR2ZB+Rt1+VOi8Qx6ppcqzQmC8UA8mch8EE8p+HSkfhdwS4IzRmYjcdxpHBMeM2mU9HQQ3dvcSY5CCzA9B2iN/kK+4u1O8vGm0615Et+Tm+7GPaDbr/HTaqOqPJpdnp0iOPeGjckMfxgHH0qvp83PB7YplzhQFO4x0+tLEaXbBdpB7BnikXDAEsvfn/Jp54b0Cw1KKxuWeZJhCFdkIwSDjw8KWtXmSB057RhLMB97z7Dc93rTN9l90fe5LORtlBZf78ad9iJ1oYL7hPT7m2lSQSSkbKzHBU+O1IescNPpKswusgbcpGB59K2GZMkkZGR3d/hWY8fq6BWLZdmPXoNv5qfpdIe3JWxVjhTCqFaXJOXIwori5uw6NHEOWJSFGKJQkC1kMYLJGrezz5nr6/xQuCAB5EznDr18zj9qomI0RcjPbdoDtk48h/j6V3DaB5pgBsrDp61al5YpMYyqp+5rrTVKQySucE5Py3+uaLQV0A7UFZ8Y6Hp8aYe0YRIn4uhHWltpFivmYZ2k39OlMFrLhcKe6gzkGrE/e1S4g/FmrNlIBJVPiFw2MGmJnnCz4lcUbuHAJpc4ZkxcsKOXRJc0tje5Z4j0R7nhyxv2UcigqGB3zzE/vVDQbZV02GWSFVkluCEGMcoA6fWnLULG4vPs9s1hTmXnZnA6+APnS/NE1g9nZsQ0iQl3x3MzH9gKnBlZLop8U6dHIFdTnsbAbY3Jz+v6VU4Vu/c+LLMHK+1QIw9R0+Ypi1WD2uW7WUQsB1G22KSYg9vf2kvLh42zt5HNVJG8Oewrr1JGPQ1lf2okx3MUW+DzD54Ga09JOe1WSPtKyK371m/2hss2t2ryRnESnwOe/PwFQfrKx9IIlnzDFDEqg8oAztsB/mhG3tTINlLc+DtsOgrs3nIjHPM77eO1Ro0hmC7pjfA/fwq0RGctDNKqqVKqd3dtgB1x51b5WltZDZDmigwJD47HYfLNcyQ3Fy6qPaSOT2ebvpn4e0ptMjkguQAbkZXmHUnbf4GmFbMzkZTccxI5SxyPjV9Z2hRMnoMfxXHEenf6VrlxZqhAD8yZ/2ncf3yrx4JTCgxlutBoaLGa3YCQb1V1sYQGhbagyuOWor68lmXtHuoiUEOH2CXRYnAxR2e5h593FKukkYJZjV154ObB5iaQajXrF9Vk4Vs49Lt45CU7E0jAIgyd8dSaA6jCq3RklLGReSPPexAAP65o3w7rhj0GPS7ZR72ihVDfhVSgfmPpzdOtLOt6jFbtsxblQ4Yj83LmpQ32Wlom1K5dBKTksVREwM4J7X7YpXjh55Hmcdjfmz3Yx+5AqzrPFMM87wWsbHdW3yOgFe6RMJ4r6KYbOkjKANuoz9asSo0Ph69a50K3blJcoAT+UHFIPHt0q6mEU5IRiT47fzt8KJ8F6mqcNPJPM3LE5AAXJxnYfrQPW7OW+s59WlACSsFhUHoual8rHjoVhI6DsnBxse+iGlW8kjIO1ljso6mqhhDSAflCgkVo/AukQmUzygPysAKpdAasn0XRPd4VZo19oerHoKLXdqCqyfikjGBkbY7xjuplGmxSQ/dnkZQO7OTnFBbtGhdo5Bhh506JMzvjW2hN5bXKhZCU5WDDJBG4Hl13pVmu4QDhueTvYdPhTzxzYq+mAxdk+0G3+4nasxmR4x13HeK4Nn/2Q==' className='profileuserimg' alt='no_image'/> */}
              {/* <img src={imag1} className="profileuserimg" alt="no_image" /> */}
            </div>
            <div className="profileinfo">
              <h4 className="profileinfoname">Safak Kocaoglu</h4>
              <h4 className="profileinfodesc">hello my friend</h4>
            </div>
          </div>
          <div className="profilerightbottom">
            <Feed />
            <Rightbar />
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
