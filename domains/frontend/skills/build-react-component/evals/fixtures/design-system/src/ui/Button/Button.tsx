import { useRender } from '@base-ui/react/use-render'
import { mergeProps } from '@base-ui/react/merge-props'

export type ButtonProps = useRender.ComponentProps<'button'> & {
  /** Visual weight. Mutually exclusive by construction. */
  variant?: 'solid' | 'ghost'
  /** What the action means. Shared vocabulary across the design system. */
  tone?: 'neutral' | 'warning' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  /** Renders on another element while keeping the button's behaviour. */
  render?: useRender.ComponentProps<'button'>['render']
}

export function Button({ variant = 'solid', tone = 'neutral', size = 'md', render, ...rest }: ButtonProps) {
  return useRender({
    render: render ?? <button type="button" />,
    props: mergeProps<'button'>({ className: `btn btn-${variant} btn-${tone} btn-${size}` }, rest),
  })
}
