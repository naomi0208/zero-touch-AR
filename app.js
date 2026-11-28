'use strict';
const productos = [
    {
        nombre: 'Mouse inalámbrico',
        codigo: 'MOU-001',
        precio: 59.90,
        stock: 24,
        minimo: 10,
        archivo: 'mouse.glb'
    },
    {
        nombre: 'Teclado mecánico',
        codigo: 'TEC-002',
        precio: 149.90,
        stock: 5,
        minimo: 10,
        archivo: 'teclado.glb'
    },
    {
        nombre: 'Laptop',
        codigo: 'LAP-003',
        precio: 2499.00,
        stock: 12,
        minimo: 5,
        archivo: 'laptop.glb'
    }
];

const $ = id => document.getElementById(id);
let modo = '';
let indice = 0;
let activo = null;
let scene = null;

function mostrar(i) {
    const p = productos[i];
    $('codigo').textContent = p.codigo;
    $('nombre').textContent = p.nombre;
    $('precio').textContent =
        'S/ ' + p.precio.toFixed(2);
    $('stock').textContent =
        `Stock: ${p.stock} unidades · mínimo: ${p.minimo}`;
    $('estado').textContent =
        p.stock < p.minimo
            ? 'Stock bajo · Reposición requerida'
            : 'Producto disponible';
    $('estado').style.color =
        p.stock < p.minimo
            ? '#b42318'
            : '#14734d';
    $('panel').hidden = false;
}

function entidad(tag, attrs, parent) {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
        e.setAttribute(k, v);
    });
    parent.appendChild(e);
    return e;
}

function modelo(parent, i, ar) {
    const escalasAR = [
        0.08,   // Mouse
        0.025,  // Teclado
        0.20    // Laptop
    ];
    const escalas3D = [
        0.13,   // Mouse
        0.035,  // Teclado
        0.30    // Laptop
    ];
    // Seleccionar escala según el modo
    const s = ar ? escalasAR[i] : escalas3D[i];
    const e = entidad('a-gltf-model', {
        src: './assets/models/' + productos[i].archivo,
        position: ar
            ? '0 0 0.18'
            : '0 0 -2.4',
        rotation: ar
            ? '65 0 0'
            : '20 0 0',
        scale: `${s} ${s} ${s}`,
        class: 'clickable'
    }, parent);
    e.addEventListener('click', () => {
        mostrar(i);
    });
    e.addEventListener('model-error', () => {
        $('status').textContent =
            'No se pudo cargar ' + productos[i].archivo;
    });
    return e;
}

function vista(i) {
    indice =
        (i + productos.length) % productos.length;
    if (activo) {
        activo.remove();
    }
    activo = modelo(scene, indice, false);
    $('panel').hidden = true;
    $('status').textContent =
        productos[indice].nombre +
        ' · Toca el objeto 3D';
}

async function iniciar(ar) {
    if (modo) return;
    $('error').textContent = '';
    // Verificar que A-Frame esté disponible
    if (!window.AFRAME) {
        $('error').textContent =
            'No se cargó A-Frame. Comprueba Internet.';
        return;
    }
    // Validaciones para realidad aumentada
    if (ar) {
        if (
            !window.isSecureContext ||
            !navigator.mediaDevices
        ) {
            $('error').textContent =
                'La cámara requiere HTTPS o localhost.';
            return;
        }
        try {
            const r = await fetch(
                './assets/targets.mind'
            );
            if (
                !r.ok ||
                r.headers.get('content-type')
                    ?.includes('text/html')
            ) {
                throw Error();
            }
        } catch {
            $('error').textContent =
                'Falta assets/targets.mind. ' +
                'Compila las tarjetas según el README. ' +
                'Puedes usar la vista 3D.';
            return;
        }
    }
    modo = ar ? 'ar' : 'demo';
    $('start').hidden = true;
    $('controls').hidden = false;
    $('prev').hidden = ar;
    $('next').hidden = ar;
    scene = document.createElement('a-scene');
    scene.setAttribute('embedded', '');
    scene.setAttribute(
        'vr-mode-ui',
        'enabled: false'
    );
    scene.setAttribute(
        'device-orientation-permission-ui',
        'enabled: false'
    );
    scene.setAttribute(
        'renderer',
        'colorManagement: true; alpha: true'
    );

    if (ar) {
        scene.setAttribute(
            'mindar-image',
            'imageTargetSrc: ./assets/targets.mind; ' +
            'maxTrack: 1; autoStart: true'
        );
        scene.addEventListener('arReady', () => {
            $('status').textContent =
                'Apunta hacia una tarjeta del catálogo';
        });
        scene.addEventListener('arError', () => {
            $('status').textContent =
                'Error de cámara o seguimiento. ' +
                'Revisa permisos y recarga.';
        });
    } else {
        scene.setAttribute(
            'background',
            'color: #263d55'
        );
    }
    entidad('a-camera', {
        position: '0 0 0',
        'look-controls': 'enabled: false',
        'wasd-controls': 'enabled: false',
        cursor: 'rayOrigin: mouse; fuse: false',
        raycaster: 'objects: .clickable'
    }, scene);
    entidad('a-light', {
        type: 'ambient',
        intensity: '1.3'
    }, scene);
    entidad('a-light', {
        type: 'directional',
        intensity: '2',
        position: '1 3 2'
    }, scene);

    if (ar) {
        productos.forEach((p, i) => {
            // Asociar producto con tarjeta
            const t = entidad('a-entity', {
                'mindar-image-target':
                    'targetIndex: ' + i
            }, scene);
            // Crear modelo correspondiente
            const m = modelo(t, i, true);
            // Cuando se reconoce la tarjeta
            t.addEventListener('targetFound', () => {
                activo = m;
                indice = i;
                $('panel').hidden = true;
                $('status').textContent =
                    p.nombre + ' · Toca el objeto 3D';
            });

            // Cuando se pierde la tarjeta
            t.addEventListener('targetLost', () => {
                if (activo === m) {
                    activo = null;
                    $('panel').hidden = true;
                    $('status').textContent =
                        'Apunta hacia una tarjeta del catálogo';
                }
            });
        });
        $('status').textContent =
            'Iniciando cámara…';
    }
    $('scene').appendChild(scene);
    if (!ar) {
        vista(0);
    }
}

$('ar').onclick = () => {
    iniciar(true);
};

$('demo').onclick = () => {
    iniciar(false);
};

$('cerrar').onclick = () => {
    $('panel').hidden = true;
};

$('prev').onclick = () => {
    vista(indice - 1);
};

$('next').onclick = () => {
    vista(indice + 1);
};

$('rotate').onclick = () => {
    if (activo) {
        const r = activo.getAttribute('rotation');
        activo.setAttribute('rotation', {
            x: r.x,
            y: r.y + 45,
            z: r.z
        });
    }
};
