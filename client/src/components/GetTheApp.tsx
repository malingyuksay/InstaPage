export default function GetTheApp() {
  return (
    <div className="w-full max-w-[350px] mx-auto text-center mt-4">
      <p className="text-sm mb-4" data-testid="text-get-app">Get the app.</p>
      <div className="flex justify-center gap-2">
        <a
          href="#"
          className="hover-elevate"
          data-testid="link-app-store"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
            alt="Download on the App Store"
            className="h-10"
          />
        </a>
        <a
          href="#"
          className="hover-elevate"
          data-testid="link-google-play"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Get it on Google Play"
            className="h-10"
          />
        </a>
      </div>
    </div>
  );
}
