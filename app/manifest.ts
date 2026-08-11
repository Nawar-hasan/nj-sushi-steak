import type { MetadataRoute } from 'next';
export default function manifest():MetadataRoute.Manifest{
 return {name:'N&J Sushi & Steak',short_name:'N&J',description:'Sushi • Steak • Signature Shrimp • Coffee',start_url:'/ar',display:'standalone',background_color:'#0d0d0f',theme_color:'#0d0d0f',icons:[{src:'/brand/NJ_logo_primary_transparent.png',sizes:'1800x1200',type:'image/png'}]};
}
