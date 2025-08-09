import React, { useState } from "react";
import { useLoaderData } from "react-router";
import CategoryCard from "../CategoryCard/CategoryCard";
import { Helmet } from "react-helmet";

const AllBooks = () => {
	const books = useLoaderData();
	const [filter, setFilter] = useState("all");

	const filteredData =
		filter === "all"
			? books
			: books.filter((book) => Number(book.quantity) > 0);

	return (
		<div>
			<Helmet>
				<title>All Books</title>
			</Helmet>
			{/* Filter all data box input value */}
			<div className="flex justify-center mt-5 w-[96%] mx-auto mb-4">
				<select
					value={filter}
					onChange={(e) => setFilter(e.target.value)}
					className="border text-black font-medium rounded px-3 py-2"
				>
					<option value="all">All Books</option>
					<option value="AvailableBooks">Show Available Books</option>
				</select>
			</div>
			<div className="h-auto bg-slate-100 w-[96%] mx-auto rounded-xl p-8 text-center font-sans">
				<>
					<div className="flex flex-wrap justify-center gap-10">
						{filteredData.map((category) => (
							<CategoryCard
								key={category._id}
								id={category._id}
								name={category.name}
								author={category.author}
								ImageUrl={category.ImageUrl}
								description={category.Description}
								category={category.category}
								content={category.content}
								quantity={category.quantity}
								rating={category.rating}
							/>
						))}
					</div>
				</>
			</div>
		</div>
	);
};

export default AllBooks;
