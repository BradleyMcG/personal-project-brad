import fun_image_2 from './images/iJonEttg.jpg'
import fun_image_3 from './images/lYwSYR0r.jpg'

function Biography() {
  return (
    <div id="about" className="Biography" class="2xl:mx-80 xl:mx-60 lg:mx-40 mx-10 mt-8 md:mt-16 pt-12">
        <h2 class="text-black lg:text-9xl text-6xl w-full font-formula">ABOUT</h2>
        <div class="w-full md:grid md:grid-cols-2 md:grid-rows-1 md:auto-cols-min mt-10 gap-8 items-center">
          <img class="w-full max-w-2xl h-auto object-cover object-center rounded-sm" src={fun_image_2} alt="Bradley hiking at a cliff lookout"/>
          <p class="md:text-2xl text-lg leading-relaxed md:ml-8 lg:ml-16 md:mr-4 xl:mr-24 md:w-auto font-tt-demibold">Software engineer focused on practical delivery, reliable systems, and clean user experiences. I enjoy shipping features that solve real business problems and improve day-to-day workflows.</p>
        </div>
        <div class="w-full md:grid md:grid-cols-2 md:grid-rows-1 md:auto-cols-min md:mt-16 mt-12 gap-8 items-center">
          <p class="md:text-2xl text-lg leading-relaxed md:ml-4 lg:ml-16 md:mr-8 xl:mr-24 md:w-auto font-tt-demibold md:order-1 order-2">Currently working at the Department of Employment &amp; Workplace Relations, I deliver front end features with TypeScript and Vue.js and support API integrations using Java and SQL. I hold a Bachelor of Engineering (Software) from QUT and bring experience across enterprise systems, automation, and cloud-backed applications.</p>
          <img class="w-full max-w-2xl h-auto object-cover object-center rounded-sm md:order-2 order-1" src={fun_image_3} alt="Bradley in a snowy mountain landscape"/>
        </div>
   </div>
  );
}

export default Biography;
