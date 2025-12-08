# Shared Components

Các component dùng chung được tách ra để tái sử dụng trong toàn bộ ứng dụng.

## Components

### SectionHeader
Component header cho các section với title và description.

```tsx
import { SectionHeader } from '@/components/shared';

<SectionHeader
  title="Tiêu đề"
  description="Mô tả"
  align="center"
  revealDirection="up"
/>
```

### Card
Component card với các hiệu ứng hover.

```tsx
import { Card } from '@/components/shared';

<Card
  hover
  hoverEffect="lift"
  shadow="md"
  padding="lg"
>
  Nội dung
</Card>
```

### Button & LinkButton
Component button với nhiều variant.

```tsx
import { Button, LinkButton } from '@/components/shared';

<Button variant="gradient" size="md" onClick={handleClick}>
  Click me
</Button>

<LinkButton href="/page" variant="primary">
  Go to page
</LinkButton>
```

### Text
Component text với nhiều variant và style.

```tsx
import { Text } from '@/components/shared';

<Text variant="h2" weight="bold" gradient>
  Heading
</Text>
```

### IconContainer
Component container cho icon.

```tsx
import { IconContainer } from '@/components/shared';

<IconContainer
  icon="UserOutlined"
  size="lg"
  variant="gradient"
  hover
/>
```

### Grid
Component grid layout responsive.

```tsx
import { Grid } from '@/components/shared';

<Grid columns={3} gap="md">
  {items.map(item => <div key={item.id}>...</div>)}
</Grid>
```

### FeatureCard
Component card cho feature/service items.

```tsx
import { FeatureCard } from '@/components/shared';

<FeatureCard
  icon="CodeOutlined"
  title="Title"
  description="Description"
  link="#"
  iconPosition="top"
/>
```

### StatCard
Component card cho statistics.

```tsx
import { StatCard } from '@/components/shared';

<StatCard
  value={1234}
  label="Label"
  gradient
/>
```

## Props Types

Tất cả các component đều có TypeScript types đầy đủ để đảm bảo type safety.

