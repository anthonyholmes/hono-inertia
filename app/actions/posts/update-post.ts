import { PostService } from '../../services/post-service'

export async function updatePost(
  id: string,
  input: { title: string; body: string }
) {
  return PostService.update(id, input)
}
