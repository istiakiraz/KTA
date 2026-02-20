import { Link } from "react-router-dom";

const AllPages = () => {
  const AllPagesLinks = [
    // ==== SYSTEM / ROOT ====
    { name: "🏠 Root (Redirect)", link: "/" },
    { name: "📄 All Pages", link: "/all-pages" },
    { name: "❌ 404 Page", link: "/random-page" },

    // ==== AUTH ====
    { name: "📝 Register", link: "/auth/register" },

    // ==== PARENT ONBOARDING ====
    { name: "🚀 Join Now", link: "/parent/join-now" },
    { name: "✅ Success", link: "/parent/success" },
    { name: "🧾 Parent Onboarding Form", link: "/parent/on-board" },

    // ==== PARENT DASHBOARD ====
    { name: "📊 Parent Dashboard", link: "/parent/dashboard" },
    { name: "🆘 Help & Support", link: "/parent/help-and-support" },
    {
      name: "💬 Support Message Details",
      link: "/parent/support-message-details",
    },
    { name: "📜 Policies & Guidelines", link: "/parent/policies" },
    { name: "📚 Resource Library", link: "/parent/resources" },
    { name: "📘 Resource Details", link: "/parent/resources-details" },
    { name: "💳 Subscription", link: "/parent/subscription" },
    { name: "🪙 Token Wallet", link: "/parent/token-wallet" },
    { name: "✍️ Consent Page", link: "/parent/consent" },
    { name: "🎓 Enrolled", link: "/parent/enrolled" },
    {
      name: "📈 My Child Learning Progress",
      link: "/parent/my-child-learning-progress",
    },
    {
      name: "⚙️ Settings",
      link: "/parent/Settings",
    },
    {
      name: "✏️ Edit Learner",
      link: "/parent/edit-learner",
    },
    {
      name: "🏫 Kingdom Thinkers Academy Details",
      link: "/parent/kingdom-thinkers-academy-details",
    },
    {
      name: "🌍 IProject International Program Details",
      link: "/parent/iproject-program-details",
    },
  ];

  return (
    <div className="py-28 px-20">
      <h1 className="text-4xl text-primary font-bold mb-10">
        All Application Pages
      </h1>

      <ul className="text-lg flex flex-col gap-3">
        {AllPagesLinks.map((item, index) => (
          <li key={index}>
            {item.name ? (
              <Link
                to={item.link}
                target="_blank"
                className="text-gray-700 hover:text-primary font-medium duration-300"
              >
                {item.name}
              </Link>
            ) : (
              <div className="my-4 border-b border-gray-300 w-1/2"></div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllPages;
