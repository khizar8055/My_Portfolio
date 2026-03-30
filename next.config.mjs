/** @type {import('next').NextConfig} */
const nextConfig = {
	webpack: (config, { dev }) => {
		if (dev) {
			// Prevent intermittent Windows fs cache rename errors in .next/cache.
			config.cache = {
				type: "memory",
			};
		}

		return config;
	},
};

export default nextConfig;
