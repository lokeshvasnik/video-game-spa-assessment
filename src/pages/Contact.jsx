import Card from "../components/Card";
import Input from "../components/Input";
import Textarea from "../components/Textarea";
import { useState } from "react";

const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <Card className="p-8">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold mb-2 text-white">
                        GET IN TOUCH
                    </h2>
                    <p className="text-gray-300 mb-6 text-sm">
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Vitae laborum ullam ab assumenda laboriosam
                        voluptate iste minima! Sit et vitae cum ab. At? Lorem
                        ipsum dolor sit amet consectetur adipisicing elit. Non,
                        laudantium?
                    </p>
                </div>
                <form
                    className="space-y-6 bg-[#0e192b] p-8 rounded-lg"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <span className="block text-white font-semibold mb-2">
                        Contact Form
                    </span>
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                        <div className="flex-1">
                            <Input
                                label="Name"
                                id="name"
                                required
                                value={form.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex-1">
                            <Input
                                label="Email Address"
                                id="email"
                                type="email"
                                required
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    <Textarea
                        label="Message"
                        id="message"
                        required
                        value={form.message}
                        onChange={handleChange}
                    />
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="bg-[#5691e6] text-white text-sm px-4 py-2 rounded"
                        >
                            Send
                        </button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default Contact;
