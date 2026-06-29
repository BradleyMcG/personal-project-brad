function Footer() {
    return (
        <div id="contact" className="Footer">
            <nav class="flex flex-wrap bg-customwhite items-center justify-between p-4">
                <div class="lg:order-1 lg:w-1/3 w-1/2 mt-4 lg:mt-0 text-center">
                    <p class="uppercase block lg:inline-block text-xl sm:ml-20 md:ml-40 lg:ml-60 text-black font-semibold font-heading font-formula">
                        &copy;2026 Bradley McGrath
                    </p>
                </div>
                <div class="lg:order-2 lg:block w-full lg:w-1/3 hidden text-center">
                    <a class="uppercase block lg:inline-block mt-4 lg:mt-0 xl:mr-10 mr-4 text-black" href="mailto:bradley.mcgrath@hotmail.com">
                        bradley.mcgrath@hotmail.com
                    </a>
                    <a class="uppercase block lg:inline-block mt-4 lg:mt-0 xl:mr-10 mr-4 text-black" href="tel:0401754548">
                        0401 754 548
                    </a>
                    <a class="uppercase block lg:inline-block mt-4 lg:mt-0 text-black" href="https://www.linkedin.com/in/bradley-j-mcgrath/">
                        LinkedIn
                    </a>
                    
                </div>
                <div class="lg:order-3 lg:block w-1/2 lg:w-1/3 text-center">
                    <a class="uppercase block lg:inline-block mt-4 lg:mt-0 sm:mr-20 md:mr-40 lg:mr-60 text-black hover:text-ironmanred text-xl font-formula" href="mailto:bradley.mcgrath@hotmail.com">
                        Contact Me
                    </a>
                </div>
            </nav>

        </div>
    );
}

export default Footer;
