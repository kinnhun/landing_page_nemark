import Quill from 'quill';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BlockEmbed = Quill.import('blots/block/embed') as any;

class ImageFigure extends BlockEmbed {
  static create(value: { url: string; caption: string; align: string }) {
    const node = super.create();
    node.setAttribute('contenteditable', 'false');
    
    const img = document.createElement('img');
    img.setAttribute('src', value.url);
    img.setAttribute('alt', value.caption || '');
    
    const caption = document.createElement('figcaption');
    caption.innerText = value.caption || '';
    
    node.appendChild(img);
    node.appendChild(caption);
    
    // Add alignment class
    if (value.align) {
        node.classList.add(`align-${value.align}`);
    } else {
        node.classList.add('align-center');
    }

    // Store data attributes for easier retrieval if needed
    node.dataset.url = value.url;
    node.dataset.caption = value.caption;
    node.dataset.align = value.align;

    return node;
  }

  static value(node: HTMLElement) {
    const img = node.querySelector('img');
    const caption = node.querySelector('figcaption');
    let align = 'center';
    if (node.classList.contains('align-left')) align = 'left';
    if (node.classList.contains('align-right')) align = 'right';

    return {
      url: img?.getAttribute('src'),
      caption: caption?.innerText || '',
      align: align
    };
  }
}

ImageFigure.blotName = 'imageFigure';
ImageFigure.tagName = 'figure';
ImageFigure.className = 'image-figure';

export default ImageFigure;
