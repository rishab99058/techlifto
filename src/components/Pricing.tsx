
import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Basic Static Website",
      originalPrice: "5,000",
      price: "2,999",
      popular: false,
      features: [
        "Up to 5 Pages Website",
        "WhatsApp Chat Integration",
        "Mobile Friendly (Responsive)",
        "Image Slider on Home Page",
        "1 Inquiry Form/Contact Form",
        "Social Media Link Integration"
      ]
    },
    {
      name: "Business Dynamic Website",
      originalPrice: "10,000",
      price: "7,999",
      popular: true,
      features: [
        "Up to 15 Pages Website",
        "Search Engine Friendly URLs",
        "WhatsApp Chat Integration",
        "Free Hosting Space for 1 Year",
        "Mobile Friendly (Responsive)",
        "Social Media Link Integration",
        "Call Button Integration",
        "5 More Features"
      ]
    },
    {
      name: "Advanced Dynamic Website",
      originalPrice: "30,000",
      price: "24,999",
      popular: false,
      features: [
        "Unlimited Dynamic Pages Website",
        "Advanced and Secure Admin Panel",
        "Admin in CodeIgniter Framework",
        "WhatsApp Chat Integration",
        "User Friendly Admin Panel",
        "Module - Product/Service/Gallery/Blog",
        "Razorpay Payment Gateway Integration",
        "Google robots.txt",
        "Search Engine Friendly URLs",
        "Free Hosting Space for 1 Year",
        "Mobile Friendly (Responsive)",
        "Image Slider on Home Page",
        "10 Inquiry Form/Contact Form",
        "Contact Google Address Map Integration",
        "Free Business Webmail Email ID",
        "Social Media Link Integration",
        "Call Button Integration",
        "Next Year ₹2,000 Hosting Renewal"
      ]
    },
    {
      name: "Shopping Website",
      originalPrice: "50,000",
      price: "29,999",
      popular: false,
      features: [
        "Dynamic Products & Categories",
        "Payment Gateway Integration",
        "COD Payment Option",
        "Product Reviews & Wishlist",
        "Coupon & Reward Points",
        "Product Compare & Quick View",
        "Cart and Checkout Page",
        "Customer Account Management",
        "Order Management & Shipping",
        "Sales Reports",
        "Search Engine Friendly URLs",
        "Dynamic Pages Management",
        "Admin Access for Content/Products",
        "WhatsApp Chat Integration",
        "Mobile Friendly (Responsive)",
        "Premium Theme"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-500">Pricing Plans</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your business needs. All plans include professional design and development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                plan.popular ? 'border-green-500' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-3xl font-bold text-green-600">₹{plan.price}</span>
                    <span className="text-lg text-gray-400 line-through">₹{plan.originalPrice}</span>
                  </div>
                  <p className="text-sm text-gray-600">One-time payment</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.slice(0, 10).map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.features.length > 10 && (
                    <li className="text-sm text-green-600 font-medium">
                      +{plan.features.length - 10} more features
                    </li>
                  )}
                </ul>

                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-green-600 to-lime-500 text-white hover:from-green-700 hover:to-lime-600 shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}>
                  Contact Us Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services Pricing */}
        <div className="mt-16 bg-gradient-to-br from-green-50 to-lime-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Additional Services</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h4 className="font-bold text-gray-900 mb-2">Google Ads Campaign</h4>
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-2xl font-bold text-green-600">₹5,000</span>
                <span className="text-gray-400 line-through">₹7,000</span>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• 1 Campaign Setup</li>
                <li>• 1 Month Support</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h4 className="font-bold text-gray-900 mb-2">SEO Services</h4>
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-2xl font-bold text-green-600">₹10,000</span>
                <span className="text-sm text-gray-600">/month</span>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• 5 Keywords SEO</li>
                <li>• Expert Consultation</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h4 className="font-bold text-gray-900 mb-2">Web Hosting</h4>
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-2xl font-bold text-green-600">₹5,000</span>
                <span className="text-sm text-gray-600">/year</span>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Custom Domain</li>
                <li>• 24/7 Support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}