import { PostService } from '../../services/post-service'

export async function createPost(input: { title: string; body: string }) {
  return PostService.create(input)
}
