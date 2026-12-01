final class OrderDetailPage extends Page
{
    use OrderDisplay;

    public function title(DataContext $context): string
    {
        return "Order {$context->model->number}";
    }

    public function headerActions(ActionFactory $action, DataContext $context): array
    {
        return [
            $action->link('Edit', OrderEditPage::class, $context->model),
            $action->use(DuplicateOrderAction::class),
        ];
    }

    public function blocks(BlockFactory $block, DataContext $context): array
    {
        return [
            $block->columns([
                $block->section('Order', [
                    $block->display($this->orderDisplay(...)),
                ]),
                $block->section('Customer', [
                    $block->display($this->customerDisplay(...)),
                ]),
            ])->widths([2, 1]),

            $block->tabs([
                $block->tab('Items', [
                    $block->table(OrderItemTable::class)->parentModel($context->model),
                ]),
                $block->tab('Comments', [
                    $block->table(OrderCommentTable::class)->parentModel($context->model),
                    $block->action(AddOrderCommentAction::class)->inline(),
                ])->lazy(),
            ]),
        ];
    }
}
