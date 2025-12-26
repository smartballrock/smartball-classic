import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SmartBallClassics() {
  return (
    <div className="min-h-screen bg-blue-950 text-orange-400">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center h-screen text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            SmartBall Classic
          </h1>
          <p className="mt-6 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            Elite AAU Basketball Program Built on IQ, Discipline, and Development
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button className="text-lg px-6 py-5">Join the Program</Button>
            <Button variant="outline" className="text-lg px-6 py-5">
              View Schedule
            </Button>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">About Us</h2>
        <p className="text-blue-100 text-lg leading-relaxed max-w-4xl mx-auto text-center">
          SmartBall Classic is an elite AAU basketball program focused on developing
          high-IQ players who understand the game at an elite level. Our teams compete and train at
          <strong>Roosevelt High School</strong> and <strong>Dewitt Clinton High School</strong>, providing
          student-athletes access to competitive environments rooted in tradition, discipline, and
          excellence. Our mission is to prepare athletes for high school, college, and beyond through structured
          coaching, competitive exposure, and character development.
        </p>
      </section>

      <section className="">AAU Programs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["12U–13U AAU Teams", "14U–15U AAU Teams", "16U–17U AAU Teams"].map((title) => (
            <Card key={title} className="bg-blue-950 border-orange-500">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">{title}</h3>
                <p className="text-blue-200">
                  High-level coaching, competitive tournaments, and year-round
                  development designed to maximize each athlete’s potential.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tournament Circuit Section */}
      <section className="py-24 px-6 bg-blue-900">
        <h2 className="text-4xl font-bold mb-10 text-center">Tournament Circuit</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-center">
          {["NY Jayhawks Circuit", "Hoop Group Events", "Made Hoops", "Zero Gravity", "AAU Nationals", "Regional & National Showcases"].map(
            (event) => (
              <div
                key={event}
                className="p-6 rounded-2xl bg-blue-950 border border-orange-500"
              >
                <p className="text-lg font-semibold">{event}</p>
              </div>
            )
          )}
        </div>
      </section>

      {/* College Exposure Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">College Exposure (16U–17U)</h2>
        <p className="text-blue-100 text-lg leading-relaxed max-w-4xl mx-auto text-center">
          Our 16U and 17U teams compete on certified courts and in NCAA live periods,
          giving players maximum exposure to college coaches and recruiters. We assist
          athletes with highlight films, recruiting guidance, and communication with
          college programs at the Division I, II, III, and JUCO levels.
        </p>
      </section>

      {/* Community Fundraising Section */}
      <section className="py-24 px-6 bg-blue-900">
        <h2 className="text-4xl font-bold mb-6 text-center">Community Fundraising</h2>
        <p className="text-orange-400 text-xl font-semibold text-center mb-6">
          Fundraising Goal: $500 Per Athlete
        </p>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-blue-100 text-lg mb-6">
            SmartBall Classic AAU is a community-supported basketball program. Each athlete is
            expected to help raise <strong>$500</strong> to support the team for the season.
          </p>
          <ul className="text-blue-100 text-lg space-y-3 mb-8">
            <li>• Official game jerseys & uniforms</li>
            <li>• Team gear & apparel</li>
            <li>• Transportation to tournaments & events</li>
            <li>• Program and operational expenses</li>
          </ul>
          <p className="text-blue-100 mb-6">
            Players participate in respectful community fundraising efforts, including
            going door-to-door or house-to-house in their neighborhoods with adult supervision.
          </p>
          <p className="text-blue-200 mb-10">
            <strong>Safety & Transparency:</strong> All fundraising is conducted with
            parent/guardian approval and follows local community rules and safety guidelines.
          </p>
        </div>
      </section>

      {/* Printable Donation Letter Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">Printable Donation Letter</h2>
        <div className="max-w-4xl mx-auto bg-blue-950 border border-orange-500 rounded-2xl p-8">
          <p className="text-blue-100 mb-4">Dear Community Supporter,</p>
          <p className="text-blue-100 mb-4">
            My name is ____________, and I am a proud player with the SmartBall Classic AAU Basketball Program.
            Our team is dedicated to developing student-athletes through discipline, teamwork, and hard work
            both on and off the court.
          </p>
          <p className="text-blue-100 mb-4">
            This season, each player is working to raise funds to help cover the cost of jerseys, team gear,
            transportation to tournaments, and overall program expenses. We are respectfully asking for your
            support through a donation of any amount.
          </p>
          <p className="text-blue-100 mb-4">
            Your contribution directly supports youth athletes and helps provide opportunities for competitive
            basketball, mentorship, and positive community engagement.
          </p>
          <p className="text-blue-100 mb-6">
            Thank you for your time, generosity, and support of SmartBall Classic AAU Basketball.
          </p>
          <p className="text-blue-100">
            Sincerely,<br />
            ___________________________<br />
            SmartBall Classic AAU Player
          </p>
          <div className="text-center mt-10">
            <Button className="text-lg px-8 py-6">Print Donation Letter</Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 bg-blue-900">
        <h2 className="text-4xl font-bold mb-10 text-center">Contact Us</h2>
        <div className="max-w-xl mx-auto text-center">
          <p className="text-blue-100 mb-6">
            Interested in joining SmartBall Classic AAU Basketball or scheduling workouts?
          </p>
          <Button className="text-lg px-8 py-6">Email the Coaching Staff</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-blue-300 border-t border-orange-500">
        © {new Date().getFullYear()} SmartBall Classic AAU Basketball. All rights reserved.
      </footer>
    </div>
  );
}
