import Navbar from "../components/Navbar";
import Button from "../components/Button";

function Home() {
  return (
    <>
      <Navbar />

      <section className="min-h-[90vh] flex items-center justify-center bg-gray-100">

        <div className="text-center">

          <h1 className="text-6xl font-bold mb-6">
            Manage Your Tasks
            <span className="text-blue-600"> Easily</span>
          </h1>

          <p className="text-gray-600 text-xl mb-10">
            Organize your work, track your progress and stay productive.
          </p>

          <Button text="Get Started" />

        </div>

      </section>
    </>
  );
}

export default Home;