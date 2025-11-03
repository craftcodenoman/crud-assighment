export const apiHandler = async (res, callback) => {
    try {
        const data = await callback();
        return res.status(200).json(data);
    } catch (error) {
        console.error("API Error:", error.message);


        if (error.response) {
            return res
                .status(error.response.status)
                .json({ error: error.response.data });
        }


        return res.status(500).json({ error: "Something went wrong" });
    }
};
