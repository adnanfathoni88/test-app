export default {
	async fetch(request, env) {
		const corsHeaders = {
			"Access-Control-Allow-Origin": "*",
			"Access-Control-Allow-Methods":
				"GET,POST,DELETE,OPTIONS",
			"Access-Control-Allow-Headers":
				"Content-Type"
		}

		if (request.method === "OPTIONS") {
			return new Response(null, {
				headers: corsHeaders
			})
		}

		// GET TODOS
		if (request.method === "GET") {
			const data = await env.MY_KV.get("todos")

			return Response.json(
				data ? JSON.parse(data) : [],
				{
					headers: corsHeaders
				}
			)
		}

		// ADD TODO
		if (request.method === "POST") {
			const body = await request.json()

			const existing =
				await env.MY_KV.get("todos")

			const todos = existing
				? JSON.parse(existing)
				: []

			const newTodo = {
				id: Date.now(),
				text: body.text
			}

			todos.push(newTodo)

			await env.MY_KV.put(
				"todos",
				JSON.stringify(todos)
			)

			return Response.json(newTodo, {
				headers: corsHeaders
			})
		}

		// DELETE TODO
		if (request.method === "DELETE") {
			const url = new URL(request.url)

			const id = Number(
				url.searchParams.get("id")
			)

			const existing =
				await env.MY_KV.get("todos")

			const todos = existing
				? JSON.parse(existing)
				: []

			const filtered = todos.filter(
				(todo) => todo.id !== id
			)

			await env.MY_KV.put(
				"todos",
				JSON.stringify(filtered)
			)

			return Response.json(
				{
					success: true
				},
				{
					headers: corsHeaders
				}
			)
		}

		return new Response("Not Found", {
			status: 404
		})
	}
}